import { Router } from 'express';
import FeeCategory from '../models/FeeCategory.js';

const router = Router();

router.get('/', async (req, res) => {
  try { res.json(await FeeCategory.find().lean()); }
  catch (e) { res.status(500).json({ error: e.message }); }
});

router.post('/', async (req, res) => {
  try {
    const data = req.body;
    if (!data.id) data.id = 'FC-' + Date.now();
    const cat = await FeeCategory.findOneAndUpdate(
      { id: data.id }, data,
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    res.status(201).json(cat);
  } catch (e) { res.status(400).json({ error: e.message }); }
});

router.put('/:id', async (req, res) => {
  try {
    const cat = await FeeCategory.findOneAndUpdate({ id: req.params.id }, req.body, { new: true });
    if (!cat) return res.status(404).json({ error: 'Not found' });
    res.json(cat);
  } catch (e) { res.status(400).json({ error: e.message }); }
});

router.delete('/:id', async (req, res) => {
  try {
    await FeeCategory.findOneAndDelete({ id: req.params.id });
    res.json({ success: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

export default router;
