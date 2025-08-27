const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');

// Routes
router.get('/', studentController.getStudents);          // GET all students
router.post('/', studentController.createStudent);       // CREATE student
router.get('/:id', studentController.getStudentById);    // GET by ID
router.put('/:id', studentController.updateStudent);     // UPDATE
router.delete('/:id', studentController.deleteStudent);  // DELETE

module.exports = router;
