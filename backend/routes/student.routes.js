const express = require('express');
const router = express.Router();
const {
  getStudents, getStudent, createStudent, updateStudent, deleteStudent,
} = require('../controllers/student.controller');
const { protect, adminOnly } = require('../middleware/auth.middleware');

router.use(protect); // All routes require authentication

router.get('/',     adminOnly, getStudents);
router.post('/',    adminOnly, createStudent);
router.get('/:id',  getStudent);         // Admin or the student themselves
router.put('/:id',  adminOnly, updateStudent);
router.delete('/:id', adminOnly, deleteStudent);

module.exports = router;
