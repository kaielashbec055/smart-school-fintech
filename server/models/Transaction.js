import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema({
  id:          { type: String, required: true, unique: true },
  studentId:   { type: String, required: true },
  studentName: { type: String },
  class:       { type: String },
  amount:      { type: Number, required: true },
  category:    { type: String },
  method:      { type: String },
  referenceNo: { type: String },
  status:      { type: String, default: 'Success' },
  date:        { type: String },
  collectedBy: { type: String }
}, { timestamps: true });

export default mongoose.model('Transaction', transactionSchema);
