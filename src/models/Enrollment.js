import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";
import User from "./User.js";
import Course from "./Course.js";

const Enrollment = sequelize.define("Enrollment", {
    role: {
        type: DataTypes.STRING,
        defaultValue: "student"
    }
});

User.belongsToMany(Course, { through: Enrollment });
Course.belongsToMany(User, { through: Enrollment });

export default Enrollment;