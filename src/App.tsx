import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function App() {
  const [data, setData] = useState<any>(null);
  const [detections, setDetections] = useState<any[]>([]);
  const [status, setStatus] = useState("Stopped");
  const [loading, setLoading] = useState(false);

  const objectData = Object.entries(data?.objects || {}).map(
    ([name, count]) => ({
      name,
      count,
    }),
  );

  const totalObjects =
    objectData.reduce((sum, item) => sum + Number(item.count), 0) || 0;

  useEffect(() => {
    const fetchData = () => {
      fetch("http://localhost:8000/analytics")
        .then((res) => res.json())
        .then((result) => setData(result))
        .catch(console.error);

      fetch("http://localhost:8000/detections")
        .then((res) => res.json())
        .then((result) => setDetections(result))
        .catch(console.error);
    };

    fetchData();

    const interval = setInterval(fetchData, 1000);

    return () => clearInterval(interval);
  }, []);

  const startAnalysis = async () => {
    try {
      setLoading(true);
      setStatus("Starting");

      await fetch("http://localhost:8000/start-camera", {
        method: "POST",
      });

      setStatus("Running");
    } catch (err) {
      console.error(err);
      setStatus("Stopped");
    } finally {
      setLoading(false);
    }
  };

  const stopAnalysis = async () => {
    try {
      await fetch("http://localhost:8000/stop-camera", {
        method: "POST",
      });

      setStatus("Stopped");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur">
        <div className="max-w-7xl mx-auto px-8 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold">AI Video Analytics Dashboard</h1>

            <p className="text-slate-400 mt-2">
              Real-Time Object Detection System
            </p>
          </div>

          <div
            className={`px-4 py-2 rounded-full font-semibold border ${
              status === "Running"
                ? "bg-green-500/20 text-green-400 border-green-500/30"
                : status === "Starting"
                  ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
                  : "bg-red-500/20 text-red-400 border-red-500/30"
            }`}
          >
            ● {status}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-8">
        {/* Buttons */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={startAnalysis}
            disabled={loading}
            className={`px-6 py-3 rounded-xl font-semibold transition-all ${
              loading
                ? "bg-slate-700 cursor-not-allowed"
                : "bg-emerald-600 hover:bg-emerald-700"
            }`}
          >
            {loading ? "Starting..." : "Start Analysis"}
          </button>

          <button
            onClick={stopAnalysis}
            className="px-6 py-3 rounded-xl font-semibold bg-red-600 hover:bg-red-700 transition-all"
          >
            Stop Analysis
          </button>
        </div>

        {/* Loading Message */}
        {loading && (
          <div className="mb-6 bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 px-4 py-3 rounded-xl animate-pulse">
            ⏳ Initializing camera, loading YOLO model and starting AI
            pipeline...
          </div>
        )}

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <p className="text-slate-400 text-sm">Total Objects Detected</p>

            <h2 className="text-5xl font-bold mt-3">{totalObjects}</h2>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <p className="text-slate-400 text-sm">Detection Records</p>

            <h2 className="text-5xl font-bold mt-3">{detections.length}</h2>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <p className="text-slate-400 text-sm">System Status</p>

            <h2 className="text-3xl font-bold mt-5">{status}</h2>
          </div>
        </div>

        {/* Chart */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-semibold mb-6">Object Analytics</h2>

          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={objectData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Detection Table */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h2 className="text-xl font-semibold mb-6">Recent Detections</h2>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left py-4 px-2">Timestamp</th>
                  <th className="text-left py-4 px-2">Object</th>
                  <th className="text-left py-4 px-2">Person</th>
                  <th className="text-left py-4 px-2">Emotion</th>
                  <th className="text-left py-4 px-2">Confidence</th>
                </tr>
              </thead>

              <tbody>
                {detections.map((d, index) => (
                  <tr
                    key={index}
                    className="border-b border-slate-800 hover:bg-slate-800/50"
                  >
                    <td className="py-3 px-2">{d.timestamp}</td>

                    <td className="py-3 px-2">{d.object || "-"}</td>

                    <td className="py-3 px-2">{d.person || "-"}</td>

                    <td className="py-3 px-2">{d.emotion || "-"}</td>

                    <td className="py-3 px-2">
                      {d.confidence?.toFixed?.(2) ?? "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
