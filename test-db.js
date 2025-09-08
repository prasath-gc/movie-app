const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'hari@123',
    database: 'moviedb'
});

db.connect(err => {
    if (err) {
        console.log('Error connecting to DB:', err);
    } else {
        console.log('Connected to MySQL!');
    }
});
