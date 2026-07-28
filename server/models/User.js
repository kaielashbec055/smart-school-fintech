import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  id:          { type: String, required: true, unique: true },
  name:        { type: String, required: true },
  email:       { type: String, required: true },
  password:    { type: String },
  role:        { type: String, enum: ['Admin', 'Student', 'Parent'], default: 'Admin' },
  avatar:      { type: String },
  schoolName:  { type: String },
  designation: { type: String },
  studentId:   { type: String },
  grade:       { type: String }
}, { timestamps: true });

export default mongoose.model('User', userSchema);
