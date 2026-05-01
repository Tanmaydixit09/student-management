const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    userId:  { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    rollNo:  { type: String, required: true, unique: true },
    phone:   { type: String },
    address: { type: String },
    dob:     { type: Date },
    gender:  { type: String, enum: ['male', 'female', 'other'] },
  },
  { timestamps: true }
);

// Populate user info when querying
studentSchema.virtual('user', { ref: 'User', localField: 'userId', foreignField: '_id', justOne: true });
studentSchema.set('toObject', { virtuals: true });
studentSchema.set('toJSON',   { virtuals: true });

module.exports = mongoose.model('Student', studentSchema);
