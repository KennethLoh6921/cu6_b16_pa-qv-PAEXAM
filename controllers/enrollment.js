/*
    instruction: setup the controller functions to handle course enrollments
    - getEnrollmentsByCourse - Retrieve all enrollments for a specific course (use `populate()` to get course details)
    - createEnrollment - Create a new enrollment for a course (ensure no duplicate enrollments for the same email and course)
*/
const Enrollment = require("../models/enrollment");

exports.getEnrollmentsByCourse = async (req, res) => {
    const enrollments = await Enrollment.find({
        course: req.params.courseId,
    }).populate("course");

    res.json(enrollments);
};

exports.createEnrollment = async (req, res) => {
    const exist = await Enrollment.findOne({
        course: req.body.course,
        email: req.body.email,
    });

    if (exist) {
        return res.status(400).json({
            message: "Already registered.",
        });
    }

    const enrollment = await Enrollment.create(req.body);

    res.json(enrollment);
};
