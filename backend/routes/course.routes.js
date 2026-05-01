const express = require('express');
const router = express.Router();
const {
  getCourses, getCourse, createCourse, updateCourse, deleteCourse,
} = require('../controllers/course.controller');
const { protect, adminOnly } = require('../middleware/auth.middleware');

router.use(protect);

router.get('/',      getCourses);           // All authenticated users
router.get('/:id',   getCourse);
router.post('/',     adminOnly, createCourse);
router.put('/:id',   adminOnly, updateCourse);
router.delete('/:id', adminOnly, deleteCourse);

module.exports = router;
