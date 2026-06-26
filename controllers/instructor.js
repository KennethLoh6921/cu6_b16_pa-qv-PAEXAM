/*
    instruction: setup the instructor controller with the following functions:
    - getInstructors - Retrieve all instructors
    - getInstructor - Retrieve a specific instructor
    - AddNewInstructor - Add a new instructor
    - updateInstructor - Update an instructor
    - deleteInstructor - Delete an instructor
*/
const Instructor = require("../models/instructor");

exports.getInstructors = async (req, res) => {
    const instructors = await Instructor.find();
    res.json(instructors);
};

exports.getInstructor = async (req, res) => {
    const instructor = await Instructor.findById(req.params.id);
    res.json(instructor);
};

exports.AddNewInstructor = async (req, res) => {
    const instructor = await Instructor.create(req.body);
    res.json(instructor);
};

exports.updateInstructor = async (req, res) => {
    const instructor = await Instructor.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(instructor);
};

exports.deleteInstructor = async (req, res) => {
    await Instructor.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
};
