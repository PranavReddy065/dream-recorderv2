import { useEffect, useState } from "react";
import { db } from "../lib/firebase";
import { collection, query, orderBy, getDocs } from "firebase/firestore";
import Link from 'next/link';

export default function Dashboard() {
  const [dreams, setDreams] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDreams = async () => {
      setLoading(true);
      const q = query(collection(db, "dreams"), orderBy("createdAt", "desc"));
      const querySnapshot = await getDocs(q);
      setDreams(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    };

    fetchDreams();
  }, []);

  if (loading) {
    return <div className="min-h-screen bg-gray-900 text-white flex justify-center items-center"><p>Loading dreams...</p></div>;
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6 md:p-10">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold">🌙 Public Dream Journal</h1>
            <Link href="/" className="text-pink-400 hover:underline">
             ← Back to Recorder
            </Link>
        </div>
        
        {dreams.length > 0 ? (
          <ul className="space-y-6">
            {dreams.map((d) => (
              <li key={d.id} className="bg-white/5 p-6 rounded-lg border border-gray-700">
                <p className="text-gray-400 text-sm mb-2">
                    {d.createdAt?.toDate().toLocaleDateString()}
                </p>
                <p className="font-semibold text-lg mb-3">Dream: <span className="font-normal text-gray-300">{d.dream}</span></p>
                <div className="border-t border-gray-700 mt-4 pt-4">
                    <h3 className="font-semibold text-md text-pink-400">Generated Scenes:</h3>
                    <p className="mt-2 whitespace-pre-wrap text-gray-300">{d.scenes}</p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-center text-gray-400 mt-10">No dreams have been recorded yet.</p>
        )}
      </div>
    </div>
  );
}