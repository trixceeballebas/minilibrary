const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Member = require('../model/Member');

// Signup
router.post('/signup', async (req, res) => {
  const { fullName, emailAddress, passwordHash, role } = req.body;
  try {
    const existing = await Member.findOne({ emailAddress });
    if (existing) return res.status(400).json({ message: 'Email already registered' });

    const hashed = await bcrypt.hash(passwordHash, 10);
    const member = new Member({ fullName, emailAddress, passwordHash: hashed, role: role || 'reader' });
    await member.save();

    const token = jwt.sign({ id: member._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ token, member: { id: member._id, fullName, emailAddress, role: member.role } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Signin
router.post('/signin', async (req, res) => {
  const { emailAddress, passwordHash } = req.body;
  try {
    const member = await Member.findOne({ emailAddress });
    if (!member) return res.status(400).json({ message: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(passwordHash, member.passwordHash);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: member._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ token, member: { id: member._id, fullName: member.fullName, emailAddress, role: member.role } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
