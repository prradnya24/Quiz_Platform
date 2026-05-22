import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AdminQuizForm() {
    const navigate = useNavigate();
    const [quizzes, setQuizzes] = useState([]);
    const [selectedQuizId, setSelectedQuizId] = useState("");
    const [newQuizTitle, setNewQuizTitle] = useState("");
    const [newQuizDescription, setNewQuizDescription] = useState("");
    const [newQuizPassingMarks, setNewQuizPassingMarks] = useState(60);
    const [showNewQuizForm, setShowNewQuizForm] = useState(false);

    const [question, setQuestion] = useState("");
    const [options, setOptions] = useState(["", "", "", ""]);
    const [correctAnswer, setCorrectAnswer] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "{}");

    useEffect(() => {
        if (user.role !== "admin") {
            alert("Admin access only");
            navigate("/dashboard");
            return;
        }
        fetchQuizzes();
    }, []);

    const fetchQuizzes = async () => {
        try {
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
            setMessage("Failed to load quizzes");
        }
    };

    const handleCreateQuiz = async (e) => {
        e.preventDefault();
        if (!newQuizTitle.trim()) {
            setMessage("Quiz title is required");
            return;
        }

        setLoading(true);
        try {
            const res = await axios.post(
                "http://localhost:5000/api/quiz/create",
                {
                    title: newQuizTitle,
                    description: newQuizDescription,
                    passingMarks: newQuizPassingMarks
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            setSelectedQuizId(res.data.quiz._id);
            setMessage("Quiz created successfully!");
            setNewQuizTitle("");
            setNewQuizDescription("");
            setNewQuizPassingMarks(60);
            setShowNewQuizForm(false);
            fetchQuizzes();
        } catch (error) {
            setMessage(
                error?.response?.data?.message ||
                "Failed to create quiz"
            );
        } finally {
            setLoading(false);
        }
    };

    const handleOptionChange = (index, value) => {
        const newOptions = [...options];
        newOptions[index] = value;
        setOptions(newOptions);
    };

    const handleAddQuestion = async (e) => {
        e.preventDefault();

        if (!selectedQuizId) {
            setMessage("Please select or create a quiz first");
            return;
        }

        if (!question.trim()) {
            setMessage("Question is required");
            return;
        }

        if (options.some(opt => !opt.trim())) {
            setMessage("All options must be filled");
            return;
        }

        if (!correctAnswer) {
            setMessage("Please select the correct answer");
            return;
        }

        setLoading(true);
        try {
            await axios.post(
                `http://localhost:5000/api/quiz/${selectedQuizId}/question`,
                {
                    question,
                    options,
                    correctAnswer
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            setMessage("Question added successfully!");
            setQuestion("");
            setOptions(["", "", "", ""]);
            setCorrectAnswer("");
        } catch (error) {
            setMessage(
                error?.response?.data?.message ||
                "Failed to add question"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: "20px", maxWidth: "900px", margin: "0 auto" }}>
            <h1>📝 Admin Quiz Management</h1>
            <hr />

            {message && (
                <div
                    style={{
                        padding: "10px",
                        marginBottom: "15px",
                        backgroundColor: message.includes("successfully")
                            ? "#d4edda"
                            : "#f8d7da",
                        color: message.includes("successfully")
                            ? "#155724"
                            : "#721c24",
                        borderRadius: "5px"
                    }}
                >
                    {message}
                </div>
            )}

            {/* Quiz Selection / Creation */}
            <div
                style={{
                    border: "1px solid #ddd",
                    padding: "15px",
                    borderRadius: "8px",
                    marginBottom: "20px",
                    backgroundColor: "#f9f9f9"
                }}
            >
                <h2>Select or Create Quiz</h2>

                {!showNewQuizForm ? (
                    <>
                        <label>
                            <strong>Select Existing Quiz:</strong>
                        </label>
                        <select
                            value={selectedQuizId}
                            onChange={(e) =>
                                setSelectedQuizId(e.target.value)
                            }
                            style={{
                                width: "100%",
                                padding: "8px",
                                marginBottom: "10px"
                            }}
                        >
                            <option value="">-- Choose a quiz --</option>
                            {quizzes.map((quiz) => (
                                <option key={quiz._id} value={quiz._id}>
                                    {quiz.title} ({quiz.questions.length} questions)
                                </option>
                            ))}
                        </select>

                        <button
                            onClick={() => setShowNewQuizForm(true)}
                            style={{
                                padding: "8px 15px",
                                backgroundColor: "#007bff",
                                color: "white",
                                border: "none",
                                borderRadius: "5px",
                                cursor: "pointer"
                            }}
                        >
                            + Create New Quiz
                        </button>
                    </>
                ) : (
                    <form onSubmit={handleCreateQuiz}>
                        <input
                            type="text"
                            placeholder="Quiz Title"
                            value={newQuizTitle}
                            onChange={(e) =>
                                setNewQuizTitle(e.target.value)
                            }
                            style={{
                                width: "100%",
                                padding: "8px",
                                marginBottom: "10px",
                                boxSizing: "border-box"
                            }}
                        />

                        <textarea
                            placeholder="Quiz Description"
                            value={newQuizDescription}
                            onChange={(e) =>
                                setNewQuizDescription(e.target.value)
                            }
                            style={{
                                width: "100%",
                                padding: "8px",
                                marginBottom: "10px",
                                boxSizing: "border-box",
                                minHeight: "80px"
                            }}
                        />

                        <label>
                            Passing Marks (%):
                            <input
                                type="number"
                                value={newQuizPassingMarks}
                                onChange={(e) =>
                                    setNewQuizPassingMarks(
                                        parseInt(e.target.value)
                                    )
                                }
                                min="0"
                                max="100"
                                style={{
                                    padding: "5px",
                                    marginLeft: "10px",
                                    width: "80px"
                                }}
                            />
                        </label>

                        <br />
                        <br />

                        <button
                            type="submit"
                            disabled={loading}
                            style={{
                                padding: "8px 15px",
                                backgroundColor: "#28a745",
                                color: "white",
                                border: "none",
                                borderRadius: "5px",
                                cursor: loading ? "not-allowed" : "pointer",
                                marginRight: "10px"
                            }}
                        >
                            {loading ? "Creating..." : "Create Quiz"}
                        </button>

                        <button
                            type="button"
                            onClick={() => setShowNewQuizForm(false)}
                            style={{
                                padding: "8px 15px",
                                backgroundColor: "#6c757d",
                                color: "white",
                                border: "none",
                                borderRadius: "5px",
                                cursor: "pointer"
                            }}
                        >
                            Cancel
                        </button>
                    </form>
                )}
            </div>

            {/* Add Question Form */}
            {selectedQuizId && (
                <div
                    style={{
                        border: "1px solid #ddd",
                        padding: "15px",
                        borderRadius: "8px",
                        backgroundColor: "#f9f9f9"
                    }}
                >
                    <h2>Add Question</h2>

                    <form onSubmit={handleAddQuestion}>
                        <label>
                            <strong>Question:</strong>
                        </label>
                        <textarea
                            value={question}
                            onChange={(e) => setQuestion(e.target.value)}
                            placeholder="Enter your question here"
                            style={{
                                width: "100%",
                                padding: "8px",
                                marginBottom: "15px",
                                boxSizing: "border-box",
                                minHeight: "80px"
                            }}
                        />

                        <label>
                            <strong>Options:</strong>
                        </label>
                        {options.map((option, index) => (
                            <div key={index} style={{ marginBottom: "10px" }}>
                                <input
                                    type="text"
                                    placeholder={`Option ${index + 1}`}
                                    value={option}
                                    onChange={(e) =>
                                        handleOptionChange(
                                            index,
                                            e.target.value
                                        )
                                    }
                                    style={{
                                        width: "100%",
                                        padding: "8px",
                                        boxSizing: "border-box"
                                    }}
                                />
                            </div>
                        ))}

                        <label>
                            <strong>Correct Answer:</strong>
                        </label>
                        <select
                            value={correctAnswer}
                            onChange={(e) =>
                                setCorrectAnswer(e.target.value)
                            }
                            style={{
                                width: "100%",
                                padding: "8px",
                                marginBottom: "15px"
                            }}
                        >
                            <option value="">-- Select correct answer --</option>
                            {options.map((option, index) => (
                                <option key={index} value={option}>
                                    {option || `Option ${index + 1}`}
                                </option>
                            ))}
                        </select>

                        <button
                            type="submit"
                            disabled={loading}
                            style={{
                                padding: "10px 20px",
                                backgroundColor: "#007bff",
                                color: "white",
                                border: "none",
                                borderRadius: "5px",
                                cursor: loading ? "not-allowed" : "pointer",
                                fontSize: "16px"
                            }}
                        >
                            {loading ? "Adding..." : "Add Question"}
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
}

export default AdminQuizForm;
