const express = require('express');
const router = express.Router();

const studentController = require('../controllers/student.controller');

<<<<<<< HEAD
// GET
router.get('/', studentController.getAllStudents);

// POST
router.post('/', studentController.createStudent);

=======
router.get('/', studentController.getAllStudents);
router.post('/', studentController.createStudent);
router.delete('/:id', studentController.deleteStudent);
router.put('/:id', studentController.updateStudent);
>>>>>>> da73730 (Initial commit - ERP student system)
module.exports = router;