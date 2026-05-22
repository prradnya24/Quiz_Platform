const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: true
    },
    options: {
        type: [String],
        required: true
    },
    correctAnswer: {
        type: String,
        required: true
    }
});

const quizSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: String,
    passingMarks: {
        type: Number,
        default: 40
    },
    questions: [questionSchema]
},
{
    timestamps: true
});

module.exports = mongoose.model("Quiz", quizSchema);