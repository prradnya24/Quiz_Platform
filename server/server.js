const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const testRoutes = require("./routes/testRoutes");
const quizRoutes = require("./routes/quizRoutes");
const resultRoutes = require("./routes/resultRoutes");

require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
const path = require('path');

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));


app.get("/", (req, res) => {
    res.send("Quiz Platform API Running");
});

// serve generated certificates
app.use('/certificates', express.static(path.join(__dirname, 'certificates')));


app.use("/api/auth", authRoutes);
app.use("/api/test", testRoutes);
app.use("/api/quiz", quizRoutes);
app.use("/api/result", resultRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});