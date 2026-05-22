import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function Result() {
    const location = useLocation();
    const [loading, setLoading] = useState(false);
    const [resultData, setResultData] = useState(null);

    const state = location.state;

    useEffect(() => {
        if (state) {
            setResultData({
                score: state.score,
                percentage: state.percentage,
                passed: state.passed,
                result: state.result,
            });
            return;
        }

        // fetch latest result for current user
        const fetchLatest = async () => {
            try {
                setLoading(true);
                const token = localStorage.getItem("token");
                const res = await axios.get("http://localhost:5000/api/result/my", {
                    headers: { Authorization: `Bearer ${token}` },
                });
                if (res.data && res.data.length > 0) {
                    const r = res.data[0];
                    setResultData({
                        score: r.score,
                        percentage: r.percentage,
                        passed: r.passed,
                        result: r,
                    });
                }
            } catch (err) {
                // ignore, handled by UI
            } finally {
                setLoading(false);
            }
        };

        fetchLatest();
    }, [state]);

    if (loading) return <h2>Loading result...</h2>;
    if (!resultData) return <h2>No result found</h2>;

    const { score, percentage, passed, result } = resultData;

    return (
        <div className="max-w-2xl mx-auto text-center py-8">
            <h1 className="text-4xl font-bold mb-2 text-gray-900">Quiz Result</h1>

            <div className="bg-white p-8 rounded shadow my-6">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Score: {score} / {score + (resultData.result?.totalQuestions || 0)}</h2>

              <h2 className="text-3xl font-bold mb-4 text-gray-900">Percentage: <span className="text-indigo-600">{percentage}%</span></h2>

              {passed ? (
                  <h2 className="text-3xl font-bold text-green-600"> Congratulations! You Passed</h2>
              ) : (
                  <h2 className="text-3xl font-bold text-red-600">❌ You Failed</h2>
              )}
            </div>

            {passed && resultData?.certificateUrl && (
                <div className="bg-white p-6 rounded shadow my-6">
                    <h3 className="text-2xl font-bold mb-4 text-gray-900">🎓 Certificate Available</h3>
                    <a href={resultData.certificateUrl} target="_blank" rel="noreferrer" className="text-indigo-600 hover:text-indigo-800 underline mb-4 block">
                        View Certificate
                    </a>
                    <button
                        className="px-4 py-2 bg-gray-600 text-white rounded"
                        onClick={async () => {
                            try {
                                const resp = await fetch(resultData.certificateUrl);
                                if (!resp.ok) throw new Error('Failed to download');
                                const blob = await resp.blob();
                                const link = document.createElement('a');
                                link.href = window.URL.createObjectURL(blob);
                                const parts = resultData.certificateUrl.split('/');
                                link.download = parts[parts.length - 1] || 'certificate.pdf';
                                document.body.appendChild(link);
                                link.click();
                                link.remove();
                            } catch (err) {
                                alert(err.message || 'Download failed');
                            }
                        }}
                    >
                        Download Certificate
                    </button>
                </div>
            )}
        </div>
    );
}

export default Result;