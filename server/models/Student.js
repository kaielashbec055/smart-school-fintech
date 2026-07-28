import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  id:              { type: String, required: true, unique: true },
  name:            { type: String, required: true },
  rollNo:          { type: String },
  class:           { type: String },
  parentName:      { type: String },
  parentEmail:     { type: String },
  parentPhone:     { type: String },
  avatar:          { type: String },
  totalFee:        { type: Number, default: 0 },
  paidFee:         { type: Number, default: 0 },
  pendingFee:      { type: Number, default: 0 },
  scholarship:     { type: Number, default: 0 },
  status:          { type: String, enum: ['Paid', 'Partial', 'Pending'], default: 'Pending' },
  aiDefaulterRisk: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Low' },
  riskScore:       { type: Number, default: 10 },
  riskFactors:     [{ type: String }],
  lastPaymentDate: { type: String },
  transportRoute:  { type: String }
}, { timestamps: true });

export default mongoose.model('Student', studentSchema);
