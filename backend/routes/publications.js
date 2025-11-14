const express = require('express');
const router = express.Router();
const Publication = require('../model/Publication');
const verifyAuth = require('../middleware/verifyAuth');
const authorize = require('../middleware/authorize');

// Public: list publications
router.get('/', async (req, res) => {
  const list = await Publication.find().sort({ createdAt: -1 });
  res.json(list);
});

// Admin only: add publication
router.post('/add', verifyAuth, authorize(['admin']), async (req, res) => {
  const { headline, writer, summary } = req.body;
  try {
    const publication = new Publication({ headline, writer, summary });
    await publication.save();
    res.status(201).json(publication);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
