const Quiz = require("../models/Quiz");
const Result = require("../models/Result");
const generateCertificate =require("../utils/generateCertificate");
const User = require("../models/User");

exports.createQuiz = async (req, res) => {

    try {
        const { title, description, passingMarks } = req.body;
        const quiz = await Quiz.create({
            title,
            description,
            passingMarks
        });
        res.status(201).json({
            message: "Quiz Created",
            quiz
        });
    } catch(error){
        res.status(500).json({
            error: error.message
        });
    }
};

exports.addQuestion = async (req, res) => {
    try {
        const { quizId } = req.params;
        const {
            question,
            options,
            correctAnswer
        } = req.body;
        const quiz = await Quiz.findById(quizId);
        if(!quiz){
            return res.status(404).json({
                message: "Quiz not found"
            });
        }

        quiz.questions.push({
            question,
            options,
            correctAnswer
        });

        await quiz.save();

        res.status(200).json({
            message: "Question Added",
            quiz
        });

    } catch(error){

        res.status(500).json({
            error: error.message
        });
    }
};

exports.getQuizzes = async (req, res) => {

    try {

        const quizzes = await Quiz.find();

        res.status(200).json(quizzes);

    } catch(error){

        res.status(500).json({
            error: error.message
        });
    }
};

exports.getQuizById = async (req, res) => {
    try {
        const { quizId } = req.params;
        const quiz = await Quiz.findById(quizId);
        if(!quiz){
            return res.status(404).json({
                message: "Quiz not found"
            });
        }
        res.status(200).json(quiz);
    } catch(error){
        res.status(500).json({
            error: error.message
        });
    }
};
exports.submitQuiz = async (req, res) => {

    
    try {

        const { quizId } = req.params;

        const { answers } = req.body;

        const quiz = await Quiz.findById(quizId);

        if(!quiz){
            return res.status(404).json({
                message: "Quiz not found"
            });
        }

        let score = 0;

        quiz.questions.forEach((question, index) => {

            if(question.correctAnswer === answers[index]){
                score++;
            }
        });

        const percentage =
            (score / quiz.questions.length) * 100;

        const passed =
            percentage >= quiz.passingMarks;


        let certificateFile = "";
        if(passed){

        const user = await User.findById(req.user.id);
        
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

    certificateFile =
        generateCertificate(
            user.name,
            quiz.title,
            percentage
        );
        }

        const result = await Result.create({

        userId: req.user.id,
        quizId,
        score,
        percentage,
        passed,
        certificateUrl: certificateFile
    });

        res.status(200).json({
            message: "Quiz Submitted",
            score,
            percentage,
            passed,
            result
        });

    } catch(error){

        res.status(500).json({
            error: error.message
        });
    }
};