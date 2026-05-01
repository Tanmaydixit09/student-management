const express = require('express');
const router = express.Router();
const { enrollStudent, getAllEnrollments, getStudentEnrollments, updateEnrollment } = require('../controllers/enrollment.controller');
const { protect, adminOnly } = require('../middleware/auth.middleware');

router.use(protect);

router.post('/',          adminOnly, enrollStudent);
router.get('/',           adminOnly, getAllEnrollments);
router.get('/me',         getStudentEnrollments);    // Student views own enrollments
router.get('/:studentId', getStudentEnrollments);   // Admin views by studentId
router.put('/:id',        adminOnly, updateEnrollment);

module.exports = router;
