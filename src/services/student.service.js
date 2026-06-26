const db = require('../config/db');

// simple code generator (temporary version)
const generateStudentCode = async () => {
    const result = await db.query(`SELECT COUNT(*) FROM student`);
    const count = parseInt(result.rows[0].count) + 1;

    return `STU-${String(count).padStart(5, '0')}`;
};

const createStudent = async (data) => {
    const student_code = await generateStudentCode();

    const query = `
        INSERT INTO student (
            student_code,
            first_name,
            father_name,
            grandfather_name,
            gender,
            date_of_birth,
            enrollment_date,
            status,
            is_active,
            created_at,
            updated_at
        )
        VALUES ($1,$2,$3,$4,$5,$6,NOW(),'Active',true,NOW(),NOW())
        RETURNING *
    `;

    const values = [
        student_code,
        data.first_name,
        data.father_name,
        data.grandfather_name,
        data.gender,
        data.date_of_birth
    ];

    const result = await db.query(query, values);
    return result.rows[0];
};

module.exports = {
    createStudent
};