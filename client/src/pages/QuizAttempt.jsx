import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function QuizAttempt() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [quiz, setQuiz] = useState(null);
    const [currentQ, setCurrentQ] = useState(0);
    const [answers, setAnswers] = useState({});

    useEffect(() => {
        fetchQuiz();
    }, []);

    const fetchQuiz = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await axios.get(
                `http://localhost:5000/api/quiz/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            setQuiz(res.data);
        } catch (error) {
            alert(
                error?.response?.data?.message ||
                "Failed to load quiz"
            );
        }
    };

    const handleOptionSelect = (option) => {
        setAnswers({
            ...answers,
            [currentQ]: option
        });
    };

    const nextQuestion = () => {
        if (currentQ < quiz.questions.length - 1) {
            setCurrentQ(currentQ + 1);
        }
    };

    const prevQuestion = () => {
        if (currentQ > 0) {
            setCurrentQ(currentQ - 1);
        }
    };

    const submitQuiz = async () => {
        try {

            const formattedAnswers = quiz.questions.map(
                (_, index) => answers[index]
            );

            const token = localStorage.getItem("token");
            const res = await axios.post(
                `http://localhost:5000/api/quiz/submit/${id}`,
                {
                    answers: formattedAnswers
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(`Score: ${res.data.score}`);

            // navigate("/dashboard");
            navigate("/result", {
        state: {
        score: res.data.score,
        percentage: res.data.percentage,
        passed: res.data.passed,
        result: res.data.result
    }
});

        } catch (error) {
            const msg = error?.response?.data?.error || error?.response?.data?.message || error.message || "Submission failed";
            alert(msg);
        }
    };

    if (!quiz) return <h2 className="text-xl font-semibold text-white">Loading quiz...</h2>;

    const question = quiz.questions[currentQ];

    return (
        <div className="p-6 max-w-4xl mx-auto bg-white rounded-3xl shadow-xl text-gray-900">

            <h2 className="text-4xl font-bold mb-4 text-gray-900">{quiz.title}</h2>

            <hr className="border-gray-200 mb-6" />

            <h3 className="text-lg font-semibold text-gray-700 mb-3">
                Question {currentQ + 1} of {quiz.questions.length}
            </h3>

            <h2 className="text-2xl font-semibold text-gray-900 mb-6">{question.question}</h2>

            <div className="space-y-3">
                {question.options.map((opt, i) => (
                    <label
                        key={i}
                        className="flex items-center gap-3 p-4 border rounded-2xl border-gray-200 cursor-pointer transition hover:border-purple-500 bg-gray-50 text-gray-900"
                    >
                        <input
                            className="h-4 w-4 text-purple-600"
                            type="radio"
                            name="option"
                            checked={answers[currentQ] === opt}
                            onChange={() => handleOptionSelect(opt)}
                        />
                        <span className="text-base font-medium">{opt}</span>
                    </label>
                ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-between">
                <button
                    className="px-5 py-3 rounded-2xl bg-gray-100 text-gray-800 font-semibold hover:bg-gray-200 disabled:opacity-50"
                    onClick={prevQuestion}
                    disabled={currentQ === 0}
                >
                    Previous
                </button>

                {currentQ < quiz.questions.length - 1 ? (
                    <button
                        className="px-5 py-3 rounded-2xl bg-purple-600 text-white font-semibold hover:bg-purple-700"
                        onClick={nextQuestion}
                    >
                        Next
                    </button>
                ) : (
                    <button
                        className="px-5 py-3 rounded-2xl bg-purple-600 text-white font-semibold hover:bg-purple-700"
                        onClick={submitQuiz}
                    >
                        Submit Quiz
                    </button>
                )}
            </div>
        </div>
    );
}

export default QuizAttempt;