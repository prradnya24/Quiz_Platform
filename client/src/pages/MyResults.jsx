import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function MyResults() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/result/my", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setResults(res.data);
    } catch (err) {
      alert(err?.response?.data?.message || "Failed to load results");
    } finally {
      setLoading(false);
    }
  };

  const downloadCert = async (url) => {
    try {
      const resp = await fetch(url);
      if (!resp.ok) throw new Error("Failed to download");
      const blob = await resp.blob();
      const link = document.createElement("a");
      link.href = window.URL.createObjectURL(blob);
      // derive filename from url
      const parts = url.split("/");
      link.download = parts[parts.length - 1] || "certificate.pdf";
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      alert(err.message || "Download failed");
    }
  };

  if (loading) return <h2 className="text-2xl font-semibold">Loading results...</h2>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-gray-900">My Results</h1>
      {results.length === 0 && <p className="text-gray-500">No results yet.</p>}

      <div className="space-y-4">
        {results.map((r) => (
          <div key={r._id} className="bg-white border p-4 rounded shadow">
            <h3 className="text-xl font-semibold text-gray-900">{r.quizId?.title || "Quiz"}</h3>
            <p className="text-gray-700 mt-2">Score: <span className="font-semibold">{r.score}</span> — <span className="font-semibold">{r.percentage}%</span></p>
            <p className={`mt-2 font-semibold ${r.passed ? 'text-green-600' : 'text-red-600'}`}>{r.passed ? '✓ Passed' : '✗ Failed'}</p>
            <p className="text-sm text-gray-500 mt-2">{new Date(r.createdAt).toLocaleString()}</p>
            {r.certificateUrl ? (
              <div className="mt-3 flex gap-2">
                <button className="px-3 py-2 bg-indigo-600 text-white rounded text-sm" onClick={() => window.open(r.certificateUrl, "_blank")}>View Certificate</button>
                <button className="px-3 py-2 bg-gray-600 text-white rounded text-sm" onClick={() => downloadCert(r.certificateUrl)}>Download</button>
              </div>
            ) : (
              <small className="text-gray-400">No certificate</small>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyResults;
