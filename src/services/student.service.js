const db = require('../config/db');

<<<<<<< HEAD
// simple code generator (temporary version)
const generateStudentCode = async () => {
    const result = await db.query(`SELECT COUNT(*) FROM student`);
    const count = parseInt(result.rows[0].count) + 1;

    return `STU-${String(count).padStart(5, '0')}`;
=======
const generateStudentCode = require('../utils/studentCodeGenerator');

const getAllStudents = async (status = 'active') => {

    let query = `
        SELECT
            student_id,
            student_code,
            first_name,
            father_name,
            grandfather_name,
            gender,
            date_of_birth,
            enrollment_date,
            status,
            is_active
        FROM student
    `;

    if (status === 'active') {
        query += ` WHERE is_active = true`;
    }

    query += ` ORDER BY student_id`;

    const result = await db.query(query);

    return result.rows;
>>>>>>> da73730 (Initial commit - ERP student system)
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
<<<<<<< HEAD

module.exports = {
    createStudent
=======
const deleteStudent = async (id) => {
    const result = await db.query(
        "DELETE FROM student WHERE student_id = $1",
        [id]
    );

    return result;
};

const updateStudent = async (id, data) => {
    const result = await db.query(
        `
        UPDATE student
        SET 
            first_name = $1,
            father_name = $2,
            grandfather_name = $3,
            gender = $4,
            date_of_birth = $5
        WHERE student_id = $6
        RETURNING *
        `,
        [
            data.first_name,
            data.father_name,
            data.grandfather_name,
            data.gender,
            data.date_of_birth,
            id
        ]
    );

    return result.rows[0];
};

module.exports = {
    getAllStudents,
    createStudent,
    deleteStudent,
    updateStudent   
>>>>>>> da73730 (Initial commit - ERP student system)
};