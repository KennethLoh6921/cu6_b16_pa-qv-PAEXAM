/*
    Instruction: setup the course controller with the following functions:
    - getCourses - Retrieve all courses (use `populate()` to get instructor details)
    - getCourse - Retrieve a specific course (use `populate()` to get instructor details)
    - AddNewCourse - Add a new course
    - updateCourse - Update a course
    - deleteCourse - Delete a course
*/

const Course = require("../models/course");

exports.getCourses = async (req, res) => {
    const courses = await Course.find().populate("instructor");
    res.json(courses);
};

exports.getCourse = async (req, res) => {
    const course = await Course.findById(req.params.id).populate("instructor");

    res.json(course);
};

exports.AddNewCourse = async (req, res) => {
    const course = await Course.create(req.body);
    res.json(course);
};

exports.updateCourse = async (req, res) => {
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true });

    res.json(course);
};

exports.deleteCourse = async (req, res) => {
    await Course.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
};
