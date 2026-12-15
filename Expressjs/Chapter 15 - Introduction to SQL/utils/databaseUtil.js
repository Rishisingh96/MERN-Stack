const mysql = require('mysql2');

const pool = mysql.createPool({
    host: 'localhost',
    user:'root',
    password: process.env.DB_PASSWORD,
    database: 'StayNest'
});

module.exports = pool.promise();