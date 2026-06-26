const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const port = 5123;

app.use(cors());
app.use(express.json());

mongoose
    .connect("mongodb://127.0.0.1:27017/eventDB")
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.log(err));

const courseRoutes = require("./routes/course");
const instructorRoutes = require("./routes/instructor");
const enrollmentRoutes = require("./routes/enrollment");

app.use("/courses", courseRoutes);
app.use("/instructors", instructorRoutes);
app.use("/enrollments", enrollmentRoutes);
// instruction: setup cors

// instruction: setup MongoDB Connection

// instruction: setup routes

app.get("/", (req, res) => {
    res.send("Good luck with the exam!");
});

// Server listening
app.listen(port, () => console.log(`Server started on port ${port}`));
