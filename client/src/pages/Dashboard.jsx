import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
    const user = JSON.parse(localStorage.getItem("user"));
    const [recent, setRecent] = useState([]);

    useEffect(() => {
        fetchRecent();
    }, []);

    const fetchRecent = async () => {
        try {
            const res = await axios.get("http://localhost:5000/api/quiz/all");
            setRecent(res.data.slice(0, 3));
        } catch (err) {
            // silently ignore fetch errors on dashboard
        }
    };

    return (
        <div>
            <h1 className="text-3xl font-bold mb-4 text-gray-900">Welcome, {user?.name || "User"}</h1>
            <p className="text-gray-600 mb-6">Role: <span className="font-semibold text-indigo-600">{user?.role === 'admin' ? 'Administrator' : 'Student'}</span></p>

            <section className="bg-white p-6 rounded shadow">
                <h2 className="text-2xl font-semibold mb-4 text-gray-900">Recent Quizzes</h2>
                {recent.length === 0 && <p className="text-gray-500">No recent quizzes available.</p>}
                {recent.map((q) => (
                    <div key={q._id} className="border-b py-3 last:border-b-0">
                        <h3 className="font-semibold text-gray-800">{q.title}</h3>
                        <p className="text-gray-600 text-sm">{q.description}</p>
                    </div>
                ))}
            </section>
        </div>
    );
}

export default Dashboard;