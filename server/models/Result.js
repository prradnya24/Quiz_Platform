const mongoose = require("mongoose");

const resultSchema = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    quizId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Quiz"
    },

    score: Number,
    percentage: Number,
    passed: Boolean,
    certificateUrl: String

},
{
    timestamps: true
});

module.exports = mongoose.model("Result", resultSchema);