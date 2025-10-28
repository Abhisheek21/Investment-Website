const express = require('express');
const pool = require('../db');  // Make sure the MySQL pool connection is correctly imported
const router = express.Router();

// Get all stocks
router.get('/stocks', (req, res) => {
  pool.query('SELECT * FROM stocks', (err, results) => {
    if (err) {
      return res.status(500).json({ message: 'Error fetching stocks', error: err });
    }
    res.json(results);  // Send the fetched stock data
  });
});

// Get stock by symbol
router.get('/stocks/:symbol', (req, res) => {
  const { symbol } = req.params;
  pool.query('SELECT * FROM stocks WHERE symbol = ?', [symbol], (err, results) => {
    if (err) {
      return res.status(500).json({ message: 'Error fetching stock data', error: err });
    }
    res.json(results[0]);  // Return stock data for the given symbol
  });
});

module.exports = router;
