import mongoose from 'mongoose';

const chequeSchema = new mongoose.Schema({
  id:            { type: String, required: true, unique: true },
  chequeNo:      { type: String },
  bankName:      { type: String },
  studentName:   { type: String },
  studentId:     { type: String },
  amount:        { type: Number },
  depositDate:   { type: String },
  clearanceDate: { type: String },
  status:        { type: String, enum: ['Pending', 'Cleared', 'Bounced'], default: 'Pending' },
  remarks:       { type: String }
}, { timestamps: true });

export default mongoose.model('Cheque', chequeSchema);
