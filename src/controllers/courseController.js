import Course from "../models/Course.js";

export const createCourse = async (req, res) => {
    try {
        const course = await Course.create(req.body);
        res.json(course);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

export const getCourses = async (req, res) => {
    const courses = await Course.findAll();
    res.json(courses);    
};