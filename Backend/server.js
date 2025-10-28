const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const port = 5000;

app.use(cors());
app.use(bodyParser.json());

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'abhishek@2148',
  database: 'stock_investments'
});

pool.getConnection((err, connection) => {
  if (err) {
    console.error('DB connection error:', err);
    return;
  }
  console.log('Connected to MySQL');
  connection.release();
});

app.post('/signup', (req, res) => {
  const { email, password } = req.body;
  const query = 'INSERT INTO users (email, password) VALUES (?, ?)';
  pool.query(query, [email, password], (err) => {
    if (err) {
      return res.status(500).json({ success: false, message: 'Signup error' });
    }
    res.status(200).json({ success: true, message: 'Signup successful' });
  });
});

app.post('/login', (req, res) => {
  const { email, password } = req.body;
  const query = 'SELECT * FROM users WHERE email = ? AND password = ?';
  pool.query(query, [email, password], (err, results) => {
    if (err || results.length === 0) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
    res.status(200).json({ success: true, message: 'Login successful' });
  });
});

app.post('/payment', (req, res) => {
  const { name, cardNumber, expirationDate, cvv } = req.body;

  if (!name || !cardNumber || !expirationDate || !cvv) {
    return res.status(400).json({ success: false, message: 'Missing payment details' });
  }

  const query = 'INSERT INTO payments (name_on_card, card_number, expiration_date, cvv) VALUES (?, ?, ?, ?)';
  pool.query(query, [name, cardNumber, expirationDate, cvv], (err) => {
    if (err) {
      console.error('Payment insert error:', err);
      return res.status(500).json({ success: false, message: 'Payment failed' });
    }
    res.status(200).json({ success: true, message: 'Payment successful' });
  });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
