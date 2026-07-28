import { Router } from 'express';
import Cheque from '../models/Cheque.js';

const router = Router();

router.get('/', async (req, res) => {
  try { res.json(await Cheque.find().sort({ createdAt: -1 }).lean()); }
  catch (e) { res.status(500).json({ error: e.message }); }
});

router.post('/', async (req, res) => {
  try {
    const data = req.body;
    if (!data.id) data.id = 'CHQ-' + Math.floor(100 + Math.random() * 900);
    const cheque = await Cheque.findOneAndUpdate(
      { id: data.id }, data,
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    res.status(201).json(cheque);
  } catch (e) { res.status(400).json({ error: e.message }); }
});

router.put('/:id', async (req, res) => {
  try {
    const cheque = await Cheque.findOneAndUpdate({ id: req.params.id }, req.body, { new: true });
    if (!cheque) return res.status(404).json({ error: 'Not found' });
    res.json(cheque);
  } catch (e) { res.status(400).json({ error: e.message }); }
});

router.delete('/:id', async (req, res) => {
  try {
    await Cheque.findOneAndDelete({ id: req.params.id });
    res.json({ success: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

export default router;
