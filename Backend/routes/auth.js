const express = require('express');
const router = express.Router();
const db = require('../db'); // your MySQL connection file

// Signup Route
router.post('/signup', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password || password.length < 6) {
    return res.status(400).json({ error: "Invalid input" });
  }

  try {
    // Check if user already exists
    const [existing] = await db.promise().query('SELECT * FROM users WHERE email = ?', [email]);
    if (existing.length > 0) {
      return res.status(409).json({ error: "Email already registered" });
    }

    // Store user
    await db.promise().query('INSERT INTO users (email, password) VALUES (?, ?)', [email, password]);
    return res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    console.error("Signup Error:", error);
    return res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
