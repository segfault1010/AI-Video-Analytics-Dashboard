/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Code2, LayoutDashboard, Terminal, FolderGit2, Cpu, Video, Download } from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from 'recharts';

import appRaw from '../RealTimeVideoAnalysis/app.py?raw';
import objRaw from '../RealTimeVideoAnalysis/detectors/object_detector.py?raw';
import faceRaw from '../RealTimeVideoAnalysis/detectors/face_recognizer.py?raw';
import emoRaw from '../RealTimeVideoAnalysis/detectors/emotion_detector.py?raw';
import dbRaw from '../RealTimeVideoAnalysis/database/db_manager.py?raw';

// Mock performance sequence for dashboard analytics loop
const performanceData = Array.from({ length: 20 }).map((_, i) => ({
  time: `10:${40 + i}`,
  fps: 28 + Math.random() * 5,
  objects: Math.floor(2 + Math.random() * 8),
  confidence: 92 + Math.random() * 6
}));

const emotionData = [
  { name: 'Happy', count: 145 },
  { name: 'Neutral', count: 82 },
  { name: 'Surprise', count: 32 },
  { name: 'Angry', count: 12 },
  { name: 'Sad', count: 8 }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'code' | 'architecture'>('dashboard');
  const [activeFile, setActiveFile] = useState('app.py');

  const fileMap: Record<string, string> = {
    'app.py': appRaw,
    'object_detector.py': objRaw,
    'face_recognizer.py': faceRaw,
    'emotion_detector.py': emoRaw,
    'db_manager.py': dbRaw,
  };

  return (
    <div className="flex flex-col h-screen w-full bg-[#050505] text-[#d4d4d4] font-sans selection:bg-cyan-500/30 overflow-hidden">
      <nav className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#0a0a0a] shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-cyan-600 rounded flex items-center justify-center">
            <div className="w-4 h-4 border-2 border-white rounded-sm"></div>
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-widest text-white uppercase">VisionCompute Pro</h1>
            <p className="text-[10px] text-cyan-500 font-mono">v2.4.0 // HIGH_PERF_MODE</p>
          </div>
        </div>
        
        <div className="flex gap-8 items-center font-mono text-[11px]">
          <div className="flex flex-col items-end">
            <span className="text-white/40 uppercase">Frame Rate</span>
            <span className="text-green-400">64.2 FPS</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-white/40 uppercase">Latency</span>
            <span className="text-green-400">12ms</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-white/40 uppercase">GPU Load</span>
            <span className="text-cyan-500">42.1%</span>
          </div>
          <div className="h-8 w-[1px] bg-white/10"></div>
          <div className="flex items-center gap-2 text-white">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span>SYSTEM ACTIVE</span>
          </div>
        </div>
      </nav>

      <main className="flex-1 flex gap-4 p-4 overflow-hidden">
        <aside className="w-64 flex flex-col gap-4">
          <div className="flex-1 border border-white/10 rounded-lg bg-[#0a0a0a] p-4 flex flex-col">
            <h2 className="text-[11px] font-bold text-white/50 uppercase tracking-widest mb-4">Modules</h2>
            <nav className="flex flex-col gap-2 space-y-1">
              <SidebarItem 
                icon={<LayoutDashboard size={14} />} 
                label="Analytics Dashboard" 
                isActive={activeTab === 'dashboard'}
                onClick={() => setActiveTab('dashboard')}
              />
              <SidebarItem 
                icon={<Code2 size={14} />} 
                label="Source Explorer" 
                isActive={activeTab === 'code'}
                onClick={() => setActiveTab('code')}
              />
              <SidebarItem 
                icon={<FolderGit2 size={14} />} 
                label="System Architecture" 
                isActive={activeTab === 'architecture'}
                onClick={() => setActiveTab('architecture')}
              />
            </nav>
            
            <div className="mt-auto pt-4 border-t border-white/10">
              <button className="flex w-full items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white text-[10px] font-bold uppercase tracking-widest py-2 px-4 rounded transition-colors border border-white/10">
                <Download size={12} />
                Export Project
              </button>
            </div>
          </div>
        </aside>

        <section className="flex-1 flex flex-col gap-4 overflow-hidden">
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' && (
              <motion.div 
                key="dashboard"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="h-full flex flex-col gap-4 overflow-y-auto pr-2"
              >
                 {/* Metrics Row */}
                 <div className="grid grid-cols-4 gap-4 shrink-0">
                    <MetricCard title="System FPS" value="29.9" unit="Hz" trend="+2.4%" />
                    <MetricCard title="Objects Tracked" value="1,204" unit="Total" trend="+142" />
                    <MetricCard title="Recognized Faces" value="12" unit="Unique" trend="+3" />
                    <MetricCard title="Avg Confidence" value="94.2" unit="%" trend="+0.8%" />
                 </div>
  
                 {/* Charts */}
                 <div className="grid grid-cols-3 gap-4 shrink-0">
                   <div className="col-span-2 border border-white/10 rounded-lg bg-[#0a0a0a] p-4 flex flex-col">
                     <h2 className="text-[11px] font-bold text-white/50 uppercase tracking-widest mb-4">Frame Processing Latency & FPS</h2>
                     <div className="h-[200px] w-full">
                       <ResponsiveContainer width="100%" height="100%">
                         <AreaChart data={performanceData}>
                           <defs>
                             <linearGradient id="colorFps" x1="0" y1="0" x2="0" y2="1">
                               <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                               <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                             </linearGradient>
                           </defs>
                           <XAxis dataKey="time" stroke="#a3a3a3" fontSize={10} tickMargin={10} axisLine={false} tickLine={false} />
                           <YAxis stroke="#a3a3a3" fontSize={10} domain={[20, 35]} axisLine={false} tickLine={false} />
                           <Tooltip 
                             contentStyle={{ backgroundColor: '#050505', borderColor: '#ffffff1a', color: '#d4d4d4', fontSize: '10px', textTransform: 'uppercase' }} 
                             itemStyle={{ color: '#06b6d4' }}
                           />
                           <Area type="monotone" dataKey="fps" stroke="#06b6d4" strokeWidth={2} fillOpacity={1} fill="url(#colorFps)" />
                         </AreaChart>
                       </ResponsiveContainer>
                     </div>
                   </div>
  
                   <div className="border border-white/10 rounded-lg bg-[#0a0a0a] p-4 flex flex-col">
                      <h2 className="text-[11px] font-bold text-white/50 uppercase tracking-widest mb-4">Emotion Distribution</h2>
                      <div className="h-[200px] w-full">
                       <ResponsiveContainer width="100%" height="100%">
                         <BarChart data={emotionData} layout="vertical" margin={{ left: 0 }}>
                           <XAxis type="number" hide />
                           <YAxis dataKey="name" type="category" stroke="#a3a3a3" fontSize={10} tickLine={false} axisLine={false} width={60} />
                           <Tooltip contentStyle={{ backgroundColor: '#050505', borderColor: '#ffffff1a', fontSize: '10px', textTransform: 'uppercase' }} cursor={{fill: '#ffffff0a'}} />
                           <Bar dataKey="count" fill="#3b82f6" radius={[0, 2, 2, 0]} barSize={12} />
                         </BarChart>
                       </ResponsiveContainer>
                      </div>
                   </div>
                 </div>
  
                 {/* Event Log */}
                 <div className="flex-1 border border-white/10 rounded-lg bg-[#0a0a0a] p-4 flex flex-col min-h-[200px]">
                    <h2 className="text-[11px] font-bold text-white/50 uppercase tracking-widest mb-3">Stream Events Log</h2>
                    <div className="flex-1 font-mono text-[10px] space-y-1 overflow-y-auto opacity-80">
                        <div className="py-0.5"><span className="text-gray-500">[10:45:12.302]</span> <span className="text-blue-400">INFO</span> Detection Event: Class <span className="text-white">Person 'Sarah'</span> with Emotion <span className="text-cyan-400">Happy</span> (Conf: 0.98)</div>
                        <div className="py-0.5"><span className="text-gray-500">[10:45:12.188]</span> <span className="text-blue-400">INFO</span> Detection Event: Class <span className="text-white">Coffee Cup</span> (Conf: 0.91)</div>
                        <div className="py-0.5"><span className="text-gray-500">[10:45:11.905]</span> <span className="text-cyan-400">WARN</span> Detection Event: Class <span className="text-white">Person 'Unknown'</span> with Emotion <span className="text-yellow-400">Surprise</span> (Conf: 0.68)</div>
                    </div>
                 </div>
              </motion.div>
            )}

            {activeTab === 'code' && (
              <motion.div 
                 key="code"
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 exit={{ opacity: 0 }}
                 className="h-full flex gap-4 overflow-hidden"
              >
                 {/* Inner File Tree */}
                 <div className="w-56 border border-white/10 rounded-lg bg-[#0a0a0a] flex flex-col p-4 overflow-y-auto">
                    <h2 className="text-[11px] font-bold text-white/50 uppercase tracking-widest mb-4">Python Backend</h2>
                    <div className="flex flex-col gap-1">
                       <FileItem icon={<Terminal size={12}/>} name="app.py" active={activeFile==='app.py'} onClick={() => setActiveFile('app.py')} />
                       
                       <div className="mt-3 px-2 flex items-center gap-2 text-white/30 text-[10px] font-bold uppercase tracking-widest mb-1">
                          <FolderGit2 size={12} /> <span>detectors/</span>
                       </div>
                       <FileItem name="object_detector.py" active={activeFile==='object_detector.py'} onClick={() => setActiveFile('object_detector.py')} indent />
                       <FileItem name="face_recognizer.py" active={activeFile==='face_recognizer.py'} onClick={() => setActiveFile('face_recognizer.py')} indent />
                       <FileItem name="emotion_detector.py" active={activeFile==='emotion_detector.py'} onClick={() => setActiveFile('emotion_detector.py')} indent />
                       
                       <div className="mt-3 px-2 flex items-center gap-2 text-white/30 text-[10px] font-bold uppercase tracking-widest mb-1">
                          <FolderGit2 size={12} /> <span>database/</span>
                       </div>
                       <FileItem name="db_manager.py" active={activeFile==='db_manager.py'} onClick={() => setActiveFile('db_manager.py')} indent />
                    </div>
                 </div>
  
                 {/* Syntax Editor Shell */}
                 <div className="flex-1 flex flex-col min-w-0 border border-white/10 rounded-lg bg-[#0a0a0a] overflow-hidden">
                    <div className="h-10 border-b border-white/10 flex items-center px-4 bg-white/5">
                       <span className="text-[10px] font-mono text-cyan-500 font-bold uppercase tracking-widest flex items-center gap-2">
                          <Code2 size={12} />
                          {activeFile}
                       </span>
                    </div>
                    <div className="flex-1 overflow-auto">
                       <SyntaxHighlighter
                          language="python"
                          style={atomDark}
                          customStyle={{ margin: 0, padding: '24px', background: 'transparent', fontSize: '12px', lineHeight: '1.6' }}
                          showLineNumbers={true}
                          wrapLongLines={false}
                       >
                          {fileMap[activeFile]}
                       </SyntaxHighlighter>
                    </div>
                 </div>
              </motion.div>
            )}

            {activeTab === 'architecture' && (
               <motion.div 
                 key="arc"
                 initial={{ opacity: 0, scale: 0.98 }}
                 animate={{ opacity: 1, scale: 1 }}
                 className="h-full flex items-center justify-center overflow-auto p-4"
              >
                 <div className="border border-white/10 rounded-lg bg-[#0a0a0a] p-8 w-full max-w-4xl relative overflow-hidden">
                    <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#06b6d4 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
                    
                    <div className="relative z-10 space-y-12">
                       <div className="flex justify-center">
                          <div className="bg-black border border-white/20 w-64 text-center py-4 rounded shadow-lg flex flex-col items-center gap-2 text-white">
                             <Video size={20} className="text-cyan-500" />
                             <span className="text-xs font-bold uppercase tracking-widest">Webcam Source (cv2)</span>
                          </div>
                       </div>
                       
                       <div className="flex justify-center relative">
                          <div className="absolute top-[-30px] border-l border-dashed border-white/30 h-8"></div>
                       </div>
  
                       <div className="grid grid-cols-3 gap-6 relative">
                          <div className="absolute top-[-25px] left-1/6 right-1/6 border-t border-dashed border-white/30"></div>
                          <div className="absolute top-[-25px] left-1/6 border-l border-dashed border-white/30 h-6"></div>
                          <div className="absolute top-[-25px] right-1/6 border-l border-dashed border-white/30 h-6"></div>
                          <div className="absolute top-[-25px] left-1/2 border-l border-dashed border-white/30 h-6"></div>
  
                          <div className="bg-black border-l-2 border-green-500 text-center py-5 rounded flex flex-col items-center justify-center gap-2 shadow-lg">
                             <span className="text-[11px] font-bold uppercase tracking-widest text-green-400 mb-1">YOLOv8</span>
                             <span className="text-[10px] text-white/50 font-mono">object_detector.py</span>
                          </div>
                          <div className="bg-black border-l-2 border-blue-500 text-center py-5 rounded flex flex-col items-center justify-center gap-2 shadow-lg">
                             <span className="text-[11px] font-bold uppercase tracking-widest text-blue-400 mb-1">dlib Registry</span>
                             <span className="text-[10px] text-white/50 font-mono">face_recognizer.py</span>
                          </div>
                          <div className="bg-black border-l-2 border-cyan-500 text-center py-5 rounded flex flex-col items-center justify-center gap-2 shadow-lg">
                             <span className="text-[11px] font-bold uppercase tracking-widest text-cyan-400 mb-1">DeepFace</span>
                             <span className="text-[10px] text-white/50 font-mono">emotion_detector.py</span>
                          </div>
                       </div>
  
                        <div className="flex justify-center relative">
                          <div className="absolute top-0 left-1/6 right-1/6 border-b border-dashed border-white/30"></div>
                          <div className="absolute top-0 left-1/6 border-l border-dashed border-white/30 h-6"></div>
                          <div className="absolute top-0 right-1/6 border-l border-dashed border-white/30 h-6"></div>
                          <div className="absolute top-0 left-1/2 border-l border-dashed border-white/30 h-10"></div>
                       </div>
  
                       <div className="flex justify-center mt-10">
                          <div className="bg-black border border-white/20 w-full max-w-md text-center py-6 rounded shadow-lg flex flex-col items-center gap-2">
                             <span className="text-[11px] text-white font-bold uppercase tracking-widest">SQLite Session Database</span>
                             <span className="text-white/40 text-[10px] font-mono mt-1">db_manager.py</span>
                             <div className="flex gap-2 mt-3">
                                <span className="bg-white/10 px-2 py-0.5 rounded text-[10px] text-white/70 font-bold uppercase tracking-widest">pandas CSV EXPORT</span>
                             </div>
                          </div>
                       </div>
                    </div>
                 </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>

      <footer className="px-6 py-2 bg-cyan-600 text-black flex justify-between items-center text-[10px] font-bold uppercase tracking-[0.2em] shrink-0">
        <span>System Architecture: Modular Multi-Threaded Process Pipeline</span>
        <span>Hardware Acceleration: CUDA Enabled [ON]</span>
        <span>Session: 02:44:12</span>
      </footer>
    </div>
  );
}

function SidebarItem({ icon, label, isActive, onClick }: { icon: React.ReactNode, label: string, isActive: boolean, onClick: () => void }) {
   return (
      <button 
         onClick={onClick}
         className={`flex items-center gap-3 px-3 py-2.5 rounded text-sm font-medium transition-all duration-200 w-full text-left
            ${isActive ? 'bg-white/5 border-l-2 border-cyan-500 text-white' : 'text-white/40 hover:bg-white/5 hover:text-[#d4d4d4] border-l-2 border-transparent'}
         `}
      >
         {icon}
         <span className="uppercase tracking-widest text-[11px]">{label}</span>
      </button>
   )
}

function FileItem({ name, active, onClick, indent = false, icon = <Code2 size={14}/> }: { name: string, active: boolean, onClick: () => void, indent?: boolean, icon?: React.ReactNode }) {
   return (
      <button 
         onClick={onClick}
         className={`flex items-center gap-2 px-2 py-1.5 rounded text-[10px] font-mono transition-colors w-full text-left
            ${indent ? 'pl-6' : ''}
            ${active ? 'bg-cyan-500/20 text-cyan-400 font-bold border-l-2 border-cyan-500' : 'text-white/40 hover:bg-white/5 hover:text-[#d4d4d4] border-l-2 border-transparent'}
         `}
      >
         {icon}
         {name}
      </button>
   )
}

function MetricCard({ title, value, unit, trend }: { title: string, value: string, unit: string, trend: string }) {
   return (
      <div className="bg-white/5 p-4 rounded border border-white/10 flex flex-col">
         <h4 className="text-[10px] font-bold text-white/50 uppercase tracking-widest mb-3">{title}</h4>
         <div className="flex items-end justify-between mt-auto">
            <div className="flex items-baseline gap-1">
               <span className="text-2xl font-bold text-white">{value}</span>
               <span className="text-[8px] uppercase text-white/40">{unit}</span>
            </div>
            <span className="text-[10px] font-mono text-green-500">{trend}</span>
         </div>
      </div>
   )
}

