const mongoose = require('mongoose');

const batchSchema = new mongoose.Schema(
  {
    name:      { type: String, required: true, trim: true },
    courseId:  { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
    startDate: { type: Date, required: true },
    endDate:   { type: Date, required: true },
    capacity:  { type: Number, default: 30 },
    isActive:  { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Batch', batchSchema);
