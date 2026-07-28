import { Router } from 'express';
import Student from '../models/Student.js';

const router = Router();

// GET all students
router.get('/', async (req, res) => {
  try {
    const students = await Student.find().lean();
    res.json(students);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// GET single student
router.get('/:id', async (req, res) => {
  try {
    const s = await Student.findOne({ id: req.params.id }).lean();
    if (!s) return res.status(404).json({ error: 'Not found' });
    res.json(s);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// POST create student
router.post('/', async (req, res) => {
  try {
    const data = req.body;
    if (!data.id) data.id = 'STU-' + Date.now();
    const student = await Student.findOneAndUpdate(
      { id: data.id },
      data,
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    res.status(201).json(student);
  } catch (e) { res.status(400).json({ error: e.message }); }
});

// PUT update student
router.put('/:id', async (req, res) => {
  try {
    const student = await Student.findOneAndUpdate(
      { id: req.params.id },
      req.body,
      { new: true }
    );
    if (!student) return res.status(404).json({ error: 'Not found' });
    res.json(student);
  } catch (e) { res.status(400).json({ error: e.message }); }
});

// DELETE student
router.delete('/:id', async (req, res) => {
  try {
    await Student.findOneAndDelete({ id: req.params.id });
    res.json({ success: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

export default router;
