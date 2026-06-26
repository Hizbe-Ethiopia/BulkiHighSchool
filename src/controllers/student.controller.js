const studentService = require('../services/student.service');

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
    }
};

module.exports = {
    createStudent
};