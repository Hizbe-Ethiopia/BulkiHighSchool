require('dotenv').config();
const express = require('express');
const db = require('./db');

const app = express();
const port = process.env.PORT || 4000;

app.use(express.json());

const asyncRoute = (handler) => (req, res, next) => {
  Promise.resolve(handler(req, res, next)).catch(next);
};

const resourceLinks = {
  students: '/students',
  teachers: '/teachers',
  classes: '/classes',
  enrollments: '/enrollments',
};

function toPositiveInt(value) {
  const number = Number(value);
  return Number.isInteger(number) && number > 0 ? number : null;
}

function cleanString(value) {
  if (value === undefined || value === null) {
    return null;
  }

  const text = String(value).trim();
  return text.length ? text : null;
}

function hasValue(value) {
  return value !== undefined && value !== null && value !== '';
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function parseEnrollmentYear(value) {
  if (value === undefined || value === null || value === '') {
    return new Date().getFullYear();
  }

  const year = Number(value);
  const maxYear = new Date().getFullYear() + 1;
  return Number.isInteger(year) && year >= 1900 && year <= maxYear ? year : null;
}

function parseGradeLevel(value) {
  const gradeLevel = Number(value);
  return Number.isInteger(gradeLevel) && gradeLevel >= 1 && gradeLevel <= 12 ? gradeLevel : null;
}

function parseOptionalId(value) {
  if (value === undefined || value === null || value === '') {
    return null;
  }

  return toPositiveInt(value);
}

function parseDate(value) {
  const text = cleanString(value);
  if (!text) {
    return null;
  }

  const date = new Date(`${text}T00:00:00.000Z`);
  return /^\d{4}-\d{2}-\d{2}$/.test(text) && !Number.isNaN(date.getTime()) && date.toISOString().startsWith(text)
    ? text
    : null;
}

function sendValidationError(res, message) {
  return res.status(400).json({ error: message });
}

function sendNotFound(res, resourceName) {
  return res.status(404).json({ error: `${resourceName} not found` });
}

function addUpdate(updates, values, columnName, value) {
  values.push(value);
  updates.push(`${columnName} = $${values.length}`);
}

function requireBodyFields(body, fields) {
  return fields.filter((field) => !cleanString(body[field]));
}

app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Bulki High School API',
    resources: resourceLinks,
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

app.get('/students', asyncRoute(async (req, res) => {
  const result = await db.query('SELECT * FROM students ORDER BY id ASC');
  res.json({ students: result.rows });
}));

app.get('/students/:id', asyncRoute(async (req, res) => {
  const id = toPositiveInt(req.params.id);
  if (!id) {
    return sendValidationError(res, 'Student id must be a positive number');
  }

  const result = await db.query('SELECT * FROM students WHERE id = $1', [id]);
  if (result.rowCount === 0) {
    return sendNotFound(res, 'Student');
  }

  return res.json({ student: result.rows[0] });
}));

app.post('/students', asyncRoute(async (req, res) => {
  const missingFields = requireBodyFields(req.body, ['first_name', 'last_name', 'email']);
  if (missingFields.length) {
    return sendValidationError(res, `${missingFields.join(', ')} required`);
  }

  const firstName = cleanString(req.body.first_name);
  const lastName = cleanString(req.body.last_name);
  const email = cleanString(req.body.email).toLowerCase();
  const enrollmentYear = parseEnrollmentYear(req.body.enrollment_year);

  if (!isValidEmail(email)) {
    return sendValidationError(res, 'Email must be valid');
  }

  if (!enrollmentYear) {
    return sendValidationError(res, 'Enrollment year must be a valid year');
  }

  const result = await db.query(
    'INSERT INTO students (first_name, last_name, email, enrollment_year) VALUES ($1, $2, $3, $4) RETURNING *',
    [firstName, lastName, email, enrollmentYear]
  );

  return res.status(201).json({ student: result.rows[0] });
}));

app.patch('/students/:id', asyncRoute(async (req, res) => {
  const id = toPositiveInt(req.params.id);
  if (!id) {
    return sendValidationError(res, 'Student id must be a positive number');
  }

  const updates = [];
  const values = [];

  if ('first_name' in req.body) {
    const firstName = cleanString(req.body.first_name);
    if (!firstName) {
      return sendValidationError(res, 'first_name cannot be empty');
    }
    addUpdate(updates, values, 'first_name', firstName);
  }

  if ('last_name' in req.body) {
    const lastName = cleanString(req.body.last_name);
    if (!lastName) {
      return sendValidationError(res, 'last_name cannot be empty');
    }
    addUpdate(updates, values, 'last_name', lastName);
  }

  if ('email' in req.body) {
    const email = cleanString(req.body.email);
    if (!email || !isValidEmail(email)) {
      return sendValidationError(res, 'Email must be valid');
    }
    addUpdate(updates, values, 'email', email.toLowerCase());
  }

  if ('enrollment_year' in req.body) {
    const enrollmentYear = parseEnrollmentYear(req.body.enrollment_year);
    if (!enrollmentYear) {
      return sendValidationError(res, 'Enrollment year must be a valid year');
    }
    addUpdate(updates, values, 'enrollment_year', enrollmentYear);
  }

  if (updates.length === 0) {
    return sendValidationError(res, 'At least one student field is required');
  }

  values.push(id);
  const result = await db.query(
    `UPDATE students SET ${updates.join(', ')} WHERE id = $${values.length} RETURNING *`,
    values
  );

  if (result.rowCount === 0) {
    return sendNotFound(res, 'Student');
  }

  return res.json({ student: result.rows[0] });
}));

app.delete('/students/:id', asyncRoute(async (req, res) => {
  const id = toPositiveInt(req.params.id);
  if (!id) {
    return sendValidationError(res, 'Student id must be a positive number');
  }

  const result = await db.query('DELETE FROM students WHERE id = $1 RETURNING id', [id]);
  if (result.rowCount === 0) {
    return sendNotFound(res, 'Student');
  }

  return res.status(204).send();
}));

app.get('/teachers', asyncRoute(async (req, res) => {
  const result = await db.query('SELECT * FROM teachers ORDER BY id ASC');
  res.json({ teachers: result.rows });
}));

app.get('/teachers/:id', asyncRoute(async (req, res) => {
  const id = toPositiveInt(req.params.id);
  if (!id) {
    return sendValidationError(res, 'Teacher id must be a positive number');
  }

  const result = await db.query('SELECT * FROM teachers WHERE id = $1', [id]);
  if (result.rowCount === 0) {
    return sendNotFound(res, 'Teacher');
  }

  return res.json({ teacher: result.rows[0] });
}));

app.post('/teachers', asyncRoute(async (req, res) => {
  const missingFields = requireBodyFields(req.body, ['first_name', 'last_name', 'email']);
  if (missingFields.length) {
    return sendValidationError(res, `${missingFields.join(', ')} required`);
  }

  const firstName = cleanString(req.body.first_name);
  const lastName = cleanString(req.body.last_name);
  const email = cleanString(req.body.email).toLowerCase();
  const subject = cleanString(req.body.subject);
  const hiredAt = hasValue(req.body.hired_at) ? parseDate(req.body.hired_at) : null;

  if (!isValidEmail(email)) {
    return sendValidationError(res, 'Email must be valid');
  }

  if (hasValue(req.body.hired_at) && !hiredAt) {
    return sendValidationError(res, 'hired_at must use YYYY-MM-DD format');
  }

  const result = await db.query(
    `INSERT INTO teachers (first_name, last_name, email, subject, hired_at)
     VALUES ($1, $2, $3, $4, COALESCE($5, CURRENT_DATE))
     RETURNING *`,
    [firstName, lastName, email, subject, hiredAt]
  );

  return res.status(201).json({ teacher: result.rows[0] });
}));

app.patch('/teachers/:id', asyncRoute(async (req, res) => {
  const id = toPositiveInt(req.params.id);
  if (!id) {
    return sendValidationError(res, 'Teacher id must be a positive number');
  }

  const updates = [];
  const values = [];

  if ('first_name' in req.body) {
    const firstName = cleanString(req.body.first_name);
    if (!firstName) {
      return sendValidationError(res, 'first_name cannot be empty');
    }
    addUpdate(updates, values, 'first_name', firstName);
  }

  if ('last_name' in req.body) {
    const lastName = cleanString(req.body.last_name);
    if (!lastName) {
      return sendValidationError(res, 'last_name cannot be empty');
    }
    addUpdate(updates, values, 'last_name', lastName);
  }

  if ('email' in req.body) {
    const email = cleanString(req.body.email);
    if (!email || !isValidEmail(email)) {
      return sendValidationError(res, 'Email must be valid');
    }
    addUpdate(updates, values, 'email', email.toLowerCase());
  }

  if ('subject' in req.body) {
    addUpdate(updates, values, 'subject', cleanString(req.body.subject));
  }

  if ('hired_at' in req.body) {
    const hiredAt = parseDate(req.body.hired_at);
    if (!hiredAt) {
      return sendValidationError(res, 'hired_at must use YYYY-MM-DD format');
    }
    addUpdate(updates, values, 'hired_at', hiredAt);
  }

  if (updates.length === 0) {
    return sendValidationError(res, 'At least one teacher field is required');
  }

  values.push(id);
  const result = await db.query(
    `UPDATE teachers SET ${updates.join(', ')} WHERE id = $${values.length} RETURNING *`,
    values
  );

  if (result.rowCount === 0) {
    return sendNotFound(res, 'Teacher');
  }

  return res.json({ teacher: result.rows[0] });
}));

app.delete('/teachers/:id', asyncRoute(async (req, res) => {
  const id = toPositiveInt(req.params.id);
  if (!id) {
    return sendValidationError(res, 'Teacher id must be a positive number');
  }

  const result = await db.query('DELETE FROM teachers WHERE id = $1 RETURNING id', [id]);
  if (result.rowCount === 0) {
    return sendNotFound(res, 'Teacher');
  }

  return res.status(204).send();
}));

const classListQuery = `
  SELECT
    c.*,
    t.first_name AS teacher_first_name,
    t.last_name AS teacher_last_name,
    t.email AS teacher_email
  FROM classes c
  LEFT JOIN teachers t ON t.id = c.teacher_id
`;

app.get('/classes', asyncRoute(async (req, res) => {
  const result = await db.query(`${classListQuery} ORDER BY c.grade_level ASC, c.name ASC`);
  res.json({ classes: result.rows });
}));

app.get('/classes/:id', asyncRoute(async (req, res) => {
  const id = toPositiveInt(req.params.id);
  if (!id) {
    return sendValidationError(res, 'Class id must be a positive number');
  }

  const result = await db.query(`${classListQuery} WHERE c.id = $1`, [id]);
  if (result.rowCount === 0) {
    return sendNotFound(res, 'Class');
  }

  return res.json({ class: result.rows[0] });
}));

app.post('/classes', asyncRoute(async (req, res) => {
  const missingFields = requireBodyFields(req.body, ['name']);
  if (missingFields.length) {
    return sendValidationError(res, `${missingFields.join(', ')} required`);
  }

  const name = cleanString(req.body.name);
  const gradeLevel = parseGradeLevel(req.body.grade_level);
  const teacherId = parseOptionalId(req.body.teacher_id);
  const schedule = cleanString(req.body.schedule);

  if (!gradeLevel) {
    return sendValidationError(res, 'grade_level must be a number from 1 to 12');
  }

  if (hasValue(req.body.teacher_id) && !teacherId) {
    return sendValidationError(res, 'teacher_id must be a positive number');
  }

  const result = await db.query(
    `INSERT INTO classes (name, grade_level, teacher_id, schedule)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [name, gradeLevel, teacherId, schedule]
  );

  return res.status(201).json({ class: result.rows[0] });
}));

app.patch('/classes/:id', asyncRoute(async (req, res) => {
  const id = toPositiveInt(req.params.id);
  if (!id) {
    return sendValidationError(res, 'Class id must be a positive number');
  }

  const updates = [];
  const values = [];

  if ('name' in req.body) {
    const name = cleanString(req.body.name);
    if (!name) {
      return sendValidationError(res, 'name cannot be empty');
    }
    addUpdate(updates, values, 'name', name);
  }

  if ('grade_level' in req.body) {
    const gradeLevel = parseGradeLevel(req.body.grade_level);
    if (!gradeLevel) {
      return sendValidationError(res, 'grade_level must be a number from 1 to 12');
    }
    addUpdate(updates, values, 'grade_level', gradeLevel);
  }

  if ('teacher_id' in req.body) {
    const teacherId = parseOptionalId(req.body.teacher_id);
    if (hasValue(req.body.teacher_id) && !teacherId) {
      return sendValidationError(res, 'teacher_id must be a positive number or null');
    }
    addUpdate(updates, values, 'teacher_id', teacherId);
  }

  if ('schedule' in req.body) {
    addUpdate(updates, values, 'schedule', cleanString(req.body.schedule));
  }

  if (updates.length === 0) {
    return sendValidationError(res, 'At least one class field is required');
  }

  values.push(id);
  const result = await db.query(
    `UPDATE classes SET ${updates.join(', ')} WHERE id = $${values.length} RETURNING *`,
    values
  );

  if (result.rowCount === 0) {
    return sendNotFound(res, 'Class');
  }

  return res.json({ class: result.rows[0] });
}));

app.delete('/classes/:id', asyncRoute(async (req, res) => {
  const id = toPositiveInt(req.params.id);
  if (!id) {
    return sendValidationError(res, 'Class id must be a positive number');
  }

  const result = await db.query('DELETE FROM classes WHERE id = $1 RETURNING id', [id]);
  if (result.rowCount === 0) {
    return sendNotFound(res, 'Class');
  }

  return res.status(204).send();
}));

const enrollmentListQuery = `
  SELECT
    e.id,
    e.student_id,
    s.first_name AS student_first_name,
    s.last_name AS student_last_name,
    e.class_id,
    c.name AS class_name,
    c.grade_level,
    e.enrolled_at
  FROM enrollments e
  JOIN students s ON s.id = e.student_id
  JOIN classes c ON c.id = e.class_id
`;

app.get('/enrollments', asyncRoute(async (req, res) => {
  const conditions = [];
  const values = [];

  if ('student_id' in req.query) {
    const studentId = toPositiveInt(req.query.student_id);
    if (!studentId) {
      return sendValidationError(res, 'student_id must be a positive number');
    }
    values.push(studentId);
    conditions.push(`e.student_id = $${values.length}`);
  }

  if ('class_id' in req.query) {
    const classId = toPositiveInt(req.query.class_id);
    if (!classId) {
      return sendValidationError(res, 'class_id must be a positive number');
    }
    values.push(classId);
    conditions.push(`e.class_id = $${values.length}`);
  }

  const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  const result = await db.query(
    `${enrollmentListQuery} ${whereClause} ORDER BY e.enrolled_at DESC, e.id DESC`,
    values
  );

  return res.json({ enrollments: result.rows });
}));

app.post('/enrollments', asyncRoute(async (req, res) => {
  const studentId = toPositiveInt(req.body.student_id);
  const classId = toPositiveInt(req.body.class_id);

  if (!studentId || !classId) {
    return sendValidationError(res, 'student_id and class_id must be positive numbers');
  }

  const result = await db.query(
    `WITH inserted AS (
       INSERT INTO enrollments (student_id, class_id)
       VALUES ($1, $2)
       RETURNING *
     )
     SELECT
       inserted.id,
       inserted.student_id,
       s.first_name AS student_first_name,
       s.last_name AS student_last_name,
       inserted.class_id,
       c.name AS class_name,
       c.grade_level,
       inserted.enrolled_at
     FROM inserted
     JOIN students s ON s.id = inserted.student_id
     JOIN classes c ON c.id = inserted.class_id`,
    [studentId, classId]
  );

  return res.status(201).json({ enrollment: result.rows[0] });
}));

app.delete('/enrollments/:id', asyncRoute(async (req, res) => {
  const id = toPositiveInt(req.params.id);
  if (!id) {
    return sendValidationError(res, 'Enrollment id must be a positive number');
  }

  const result = await db.query('DELETE FROM enrollments WHERE id = $1 RETURNING id', [id]);
  if (result.rowCount === 0) {
    return sendNotFound(res, 'Enrollment');
  }

  return res.status(204).send();
}));

app.get('/students/:id/classes', asyncRoute(async (req, res) => {
  const id = toPositiveInt(req.params.id);
  if (!id) {
    return sendValidationError(res, 'Student id must be a positive number');
  }

  const student = await db.query('SELECT * FROM students WHERE id = $1', [id]);
  if (student.rowCount === 0) {
    return sendNotFound(res, 'Student');
  }

  const classes = await db.query(
    `${enrollmentListQuery} WHERE e.student_id = $1 ORDER BY c.grade_level ASC, c.name ASC`,
    [id]
  );

  return res.json({ student: student.rows[0], classes: classes.rows });
}));

app.get('/classes/:id/students', asyncRoute(async (req, res) => {
  const id = toPositiveInt(req.params.id);
  if (!id) {
    return sendValidationError(res, 'Class id must be a positive number');
  }

  const classResult = await db.query('SELECT * FROM classes WHERE id = $1', [id]);
  if (classResult.rowCount === 0) {
    return sendNotFound(res, 'Class');
  }

  const students = await db.query(
    `${enrollmentListQuery} WHERE e.class_id = $1 ORDER BY s.last_name ASC, s.first_name ASC`,
    [id]
  );

  return res.json({ class: classResult.rows[0], students: students.rows });
}));

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((error, req, res, next) => {
  console.error(error);

  if (error.code === '23505') {
    return res.status(409).json({ error: 'A record with this information already exists' });
  }

  if (error.code === '23503') {
    return res.status(400).json({ error: 'Related student, teacher, or class was not found' });
  }

  if (error.code === '23502') {
    return res.status(400).json({ error: 'A required field is missing' });
  }

  if (error.code === '22P02') {
    return res.status(400).json({ error: 'Invalid value format' });
  }

  return res.status(500).json({ error: 'Unexpected server error' });
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Bulki High School API listening on port ${port}`);
  });
}

module.exports = app;
