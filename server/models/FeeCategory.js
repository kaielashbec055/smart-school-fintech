import mongoose from 'mongoose';

const feeCategorySchema = new mongoose.Schema({
  id:          { type: String, required: true, unique: true },
  name:        { type: String, required: true },
  amount:      { type: Number, required: true },
  frequency:   { type: String },
  description: { type: String }
}, { timestamps: true });

export default mongoose.model('FeeCategory', feeCategorySchema);
