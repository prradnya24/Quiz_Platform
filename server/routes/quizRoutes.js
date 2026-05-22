const express = require("express");
const router = express.Router();

const {
    createQuiz,
    addQuestion,
    getQuizzes,
    getQuizById,
    submitQuiz
} = require("../controllers/quizController");

const {
    protect,
    adminOnly
} = require("../middleware/authMiddleware");

router.post(
    "/create",
    protect,
    adminOnly,
    createQuiz
);

router.post(
    "/:quizId/question",
    protect,
    adminOnly,
    addQuestion
);

router.get(
    "/all",
    protect,
    getQuizzes
);

router.get(
    "/:quizId",
    protect,
    getQuizById
);

router.post(
    "/submit/:quizId",
    protect,
    submitQuiz
);

module.exports = router;