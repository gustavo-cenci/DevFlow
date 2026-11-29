const mysql = require('mysql2/promise');
require('dotenv').config();

const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'senai',
    database: 'devflow_db',
    waitForConnections: true,
    connectionLimit: 10,
});

module.exports = db;