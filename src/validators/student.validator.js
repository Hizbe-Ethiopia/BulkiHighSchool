// src/validators/student.validator.js

const validateStudent = (data) => {
    const errors = [];

    if (!data.first_name) errors.push("First name is required");
    if (!data.father_name) errors.push("Father name is required");
    if (!data.grandfather_name) errors.push("Grandfather name is required");

    if (!data.gender) errors.push("Gender is required");

    if (!data.date_of_birth) {
        errors.push("Date of birth is required");
    }

    return {
        isValid: errors.length === 0,
        errors
    };
};

module.exports = {
    validateStudent
};