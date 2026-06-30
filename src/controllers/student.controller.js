const studentService = require('../services/student.service');
<<<<<<< HEAD

const createStudent = async (req, res) => {
    try {
        const { first_name, father_name, grandfather_name, gender, date_of_birth } = req.body;

        // basic validation (minimal but clean)
        if (!first_name || !father_name || !grandfather_name || !gender || !date_of_birth) {
            return res.status(400).json({
                success: false,
                message: "All required fields must be provided"
            });
        }

        const newStudent = await studentService.createStudent(req.body);

        res.status(201).json({
            success: true,
            message: "Student created successfully",
            data: newStudent
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
=======
const { success, error } = require('../utils/response');
const { validateStudent } = require('../validators/student.validator');

// GET students
const getAllStudents = async (req, res) => {
    try {
        const status = req.query.status || 'active';

        const students = await studentService.getAllStudents(status);

        return success(
            res,
            {
                count: students.length,
                students
            },
            "Students fetched successfully"
        );

    } catch (err) {
        return error(res, err.message);
    }
};

// CREATE student
const createStudent = async (req, res) => {
    try {
        // 1. VALIDATION LAYER
        const validation = validateStudent(req.body);

        if (!validation.isValid) {
            return error(
                res,
                "Validation failed",
                400,
                validation.errors
            );
        }

        // 2. SERVICE LAYER
        const newStudent = await studentService.createStudent(req.body);

        // 3. RESPONSE
        return success(
            res,
            newStudent,
            "Student created successfully",
            201
        );

    } catch (err) {
        return error(res, err.message);
    }
};
const deleteStudent = async (req, res) => {
    try {
        const { id } = req.params;

        await studentService.deleteStudent(id);

        return success(
            res,
            null,
            "Student deleted successfully"
        );

    } catch (err) {
        return error(res, err.message);
    }
};
const updateStudent = async (req, res) => {
    try {
        const { id } = req.params;

        const updatedStudent = await studentService.updateStudent(id, req.body);

        return success(
            res,
            updatedStudent,
            "Student updated successfully"
        );

    } catch (err) {
        return error(res, err.message);
>>>>>>> da73730 (Initial commit - ERP student system)
    }
};

module.exports = {
<<<<<<< HEAD
    createStudent
=======
    getAllStudents,
    createStudent,
    deleteStudent,
     updateStudent 
>>>>>>> da73730 (Initial commit - ERP student system)
};