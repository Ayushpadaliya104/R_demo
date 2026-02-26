import express from 'express';
import Query from '../models/Query.js';
import { verifyToken, verifyAdmin } from '../middleware/auth.js';

const router = express.Router();

// Create query
router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    const query = new Query({ name, email, message, status: 'open' });
    await query.save();

    res.status(201).json({ message: 'Query submitted', query });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all queries (admin only)
router.get('/', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const queries = await Query.find();
    res.json(queries);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single query
router.get('/:id', async (req, res) => {
  try {
    const query = await Query.findById(req.params.id);
    if (!query) {
      return res.status(404).json({ error: 'Query not found' });
    }
    res.json(query);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update query status and reply (admin only)
router.put('/:id', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const { status, reply } = req.body;

    const query = await Query.findByIdAndUpdate(
      req.params.id,
      { status, reply },
      { new: true }
    );

    if (!query) {
      return res.status(404).json({ error: 'Query not found' });
    }

    res.json({ message: 'Query updated', query });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete query (admin only)
router.delete('/:id', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const query = await Query.findByIdAndDelete(req.params.id);

    if (!query) {
      return res.status(404).json({ error: 'Query not found' });
    }

    res.json({ message: 'Query deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
