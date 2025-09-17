import Enrollment from "../models/Enrollment.js";
import User from "../models/User.js";
import Course from "../models/Course.js";

export const enrollUser = async (req, res) => {
    try {
        const { userId, courseId, role } = req.body;
        const enrollment = await Enrollment.create({ UserId: userId, CourseId: courseId, role });
        res.json(enrollment);
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
};

export const getEnrollments = async (req, res) => {
    const enrollments = await Enrollment.findAll({ include: [User, Course] });
    res.json(enrollments);
};