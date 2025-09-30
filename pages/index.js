import { useState } from "react";
import { db } from "../lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import Link from "next/link";

export default function Home() {
  const [dream, setDream] = useState("");
  const [scenes, setScenes] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!dream.trim()) return;
    setLoading(true);
    setError("");
    setScenes("");

    try {
      const res = await fetch("/api/scenes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dream }),
      });
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || "Failed to generate scenes.");
      }
      
      setScenes(data.scenes);

      await addDoc(collection(db, "dreams"), {
        dream,
        scenes: data.scenes,
        createdAt: serverTimestamp(),
      });
      setDream("");

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-4xl font-bold">🌙 Dream Recorder</h1>
          <Link href="/dashboard" className="text-pink-400 hover:underline">
            View All Dreams →
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="w-full">
          <textarea
            className="w-full p-4 rounded-lg bg-gray-800 text-white border border-gray-700 focus:ring-2 focus:ring-pink-500 outline-none transition"
            rows="6"
            placeholder="Describe your dream..."
            value={dream}
            onChange={(e) => setDream(e.target.value)}
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="mt-4 w-full bg-pink-600 hover:bg-pink-700 py-3 rounded-lg font-semibold transition disabled:bg-pink-800 disabled:cursor-not-allowed"
          >
            {loading ? "Recording..." : "Record Dream"}
          </button>
        </form>

        {error && <div className="mt-6 w-full bg-red-500/20 text-red-300 p-4 rounded-lg">{error}</div>}
        
        {scenes && (
          <div className="mt-6 w-full bg-white/10 p-5 rounded-lg">
            <h2 className="text-2xl font-semibold mb-3">Generated Scenes</h2>
            <p className="whitespace-pre-wrap text-gray-300">{scenes}</p>
          </div>
        )}
      </div>
    </div>
  );
}