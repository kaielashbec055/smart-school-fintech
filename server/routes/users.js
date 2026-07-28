import { Router } from 'express';
import User from '../models/User.js';

const router = Router();

router.get('/', async (req, res) => {
  try { res.json(await User.find().lean()); }
  catch (e) { res.status(500).json({ error: e.message }); }
});

router.post('/', async (req, res) => {
  try {
    const data = req.body;
    if (!data.id) data.id = 'usr_' + Date.now();
    const user = await User.findOneAndUpdate(
      { id: data.id }, data,
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    res.status(201).json(user);
  } catch (e) { res.status(400).json({ error: e.message }); }
});

router.put('/:id', async (req, res) => {
  try {
    const user = await User.findOneAndUpdate({ id: req.params.id }, req.body, { new: true });
    if (!user) return res.status(404).json({ error: 'Not found' });
    res.json(user);
  } catch (e) { res.status(400).json({ error: e.message }); }
});

export default router;
