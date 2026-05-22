import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function QuizList() {

    const [quizzes, setQuizzes] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchQuizzes();
    }, []);

    const fetchQuizzes = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await axios.get(
                "http://localhost:5000/api/quiz/all",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            setQuizzes(res.data);
        } catch (error) {
            alert(
                error?.response?.data?.message ||
                "Failed to load quizzes"
            );
        }
    };

    const startQuiz = (id) => {
        navigate(`/quiz/${id}`);
    };

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6 text-gray-900">Available Quizzes</h1>

            {quizzes.length === 0 && (
                <p className="text-gray-500">No quizzes available</p>
            )}

            <div className="space-y-4">
              {quizzes.map((quiz) => (
                  <div
                      key={quiz._id}
                      className="bg-white border border-gray-200 p-6 rounded shadow hover:shadow-lg transition"
                  >
                      <h2 className="text-2xl font-semibold text-gray-900 mb-2">{quiz.title}</h2>
                      <p className="text-gray-600 mb-3">{quiz.description}</p>
                      <p className="text-sm text-gray-500 mb-4">Passing Marks: <span className="font-semibold text-indigo-600">{quiz.passingMarks}%</span></p>

                      <button onClick={() => startQuiz(quiz._id)} className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">
                          Start Quiz
                      </button>
                  </div>
              ))}
            </div>
        </div>
    );
}

export default QuizList;