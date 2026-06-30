const db = require('../config/db');

const generateStudentCode = async () => {
    const year = new Date().getFullYear().toString().slice(-2);

    // Get last inserted student for current year
    const result = await db.query(`
        SELECT student_code
        FROM student
        WHERE student_code LIKE $1
        ORDER BY student_id DESC
        LIMIT 1
    `, [`BHS/%/${year}`]);

    let nextNumber = 1;

    if (result.rows.length > 0) {
        const lastCode = result.rows[0].student_code;

        // Example: BHS/0005/26 → extract 0005
        const parts = lastCode.split('/');
        nextNumber = parseInt(parts[1]) + 1;
    }

    const formattedNumber = String(nextNumber).padStart(4, '0');

    return `BHS/${formattedNumber}/${year}`;
};

module.exports = generateStudentCode;