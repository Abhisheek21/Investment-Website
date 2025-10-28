const mysql = require('mysql2');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',  // Your MySQL username
  password: 'abhishek@2148',  // Your MySQL password
  database: 'stock_investments',  // Your database name
});

module.exports = pool;
//Email:abhishekvijay2184@gmail.com
// Pass:abc
