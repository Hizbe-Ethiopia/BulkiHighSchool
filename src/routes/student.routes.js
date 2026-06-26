const express = require('express');
const router = express.Router();

const studentController = require('../controllers/student.controller');

// GET
router.get('/', studentController.getAllStudents);

// POST
router.post('/', studentController.createStudent);

module.exports = router;