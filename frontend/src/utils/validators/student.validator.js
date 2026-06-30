export const validateStudent = (form) => {
    const errors = {};

    // First Name
    if (!form.first_name || form.first_name.trim() === "") {
        errors.first_name = "First name is required";
    }

    // Father Name
    if (!form.father_name || form.father_name.trim() === "") {
        errors.father_name = "Father name is required";
    }

    // Grandfather Name
    if (!form.grandfather_name || form.grandfather_name.trim() === "") {
        errors.grandfather_name = "Grandfather name is required";
    }

    // Gender
    if (!form.gender) {
        errors.gender = "Gender is required";
    }

    // Date of Birth
    if (!form.date_of_birth) {
        errors.date_of_birth = "Date of birth is required";
    } else {
        const dob = new Date(form.date_of_birth);
        const today = new Date();

        if (dob > today) {
            errors.date_of_birth = "Date of birth cannot be in the future";
        }
    }

    return errors;
};