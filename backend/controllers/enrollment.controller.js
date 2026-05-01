const Enrollment = require('../models/Enrollment');
const Student = require('../models/Student');

// @POST /api/enroll
const enrollStudent = async (req, res) => {
  try {
    const { studentId, courseId, batchId } = req.body;

    const existing = await Enrollment.findOne({ studentId, courseId });
    if (existing) return res.status(400).json({ success: false, message: 'Student already enrolled in this course' });

    const enrollment = await Enrollment.create({ studentId, courseId, batchId });
    await enrollment.populate([
      { path: 'studentId', populate: { path: 'userId', select: 'name email' } },
      { path: 'courseId', select: 'title fees' },
      { path: 'batchId', select: 'name startDate endDate' },
    ]);

    res.status(201).json({ success: true, data: enrollment });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @GET /api/enroll  (all enrollments - admin)
const getAllEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find()
      .populate({ path: 'studentId', populate: { path: 'userId', select: 'name email' } })
      .populate('courseId', 'title')
      .populate('batchId', 'name startDate endDate');
    res.json({ success: true, count: enrollments.length, data: enrollments });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @GET /api/enroll/:studentId  (student's own enrollments)
const getStudentEnrollments = async (req, res) => {
  try {
    // If role is student, find their Student doc first
    let { studentId } = req.params;

    if (req.user.role === 'student') {
      const profile = await Student.findOne({ userId: req.user._id });
      if (!profile) return res.status(404).json({ success: false, message: 'Student profile not found' });
      studentId = profile._id;
    }

    const enrollments = await Enrollment.find({ studentId })
      .populate('courseId', 'title description fees duration')
      .populate('batchId', 'name startDate endDate');

    res.json({ success: true, count: enrollments.length, data: enrollments });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @PUT /api/enroll/:id  (update status)
const updateEnrollment = async (req, res) => {
  try {
    const enrollment = await Enrollment.findByIdAndUpdate(
      req.params.id, { status: req.body.status }, { new: true }
    );
    if (!enrollment) return res.status(404).json({ success: false, message: 'Enrollment not found' });
    res.json({ success: true, data: enrollment });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { enrollStudent, getAllEnrollments, getStudentEnrollments, updateEnrollment };
