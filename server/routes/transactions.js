import { Router } from 'express';
import Transaction from '../models/Transaction.js';

const router = Router();

router.get('/', async (req, res) => {
  try { res.json(await Transaction.find().sort({ createdAt: -1 }).lean()); }
  catch (e) { res.status(500).json({ error: e.message }); }
});

router.post('/', async (req, res) => {
  try {
    const data = req.body;
    if (!data.id) data.id = 'TXN-' + Math.floor(10000 + Math.random() * 90000);
    const txn = await Transaction.findOneAndUpdate(
      { id: data.id }, data,
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    res.status(201).json(txn);
  } catch (e) { res.status(400).json({ error: e.message }); }
});

router.put('/:id', async (req, res) => {
  try {
    const txn = await Transaction.findOneAndUpdate({ id: req.params.id }, req.body, { new: true });
    if (!txn) return res.status(404).json({ error: 'Not found' });
    res.json(txn);
  } catch (e) { res.status(400).json({ error: e.message }); }
});

router.delete('/:id', async (req, res) => {
  try {
    await Transaction.findOneAndDelete({ id: req.params.id });
    res.json({ success: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

export default router;
