const express = require('express');
const mysql = require('mysql2');
const path = require('path');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MySQL
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'hari@123', // replace with your MySQL password
    database: 'moviedb'
});

db.connect(err => {
    if(err) console.log('Error connecting to DB:', err.message);
    else console.log('Connected to MySQL');
});

// --- Movie search API (return multiple matches, case-insensitive) ---
app.get('/movie/:title', (req, res) => {
    const title = req.params.title.trim();
    const sql = 'SELECT * FROM movies WHERE LOWER(title) LIKE LOWER(?)';
    db.query(sql, [`%${title}%`], (err, results) => {
        if(err) return res.status(500).send(err);
        if(results.length === 0) return res.status(404).send({ message: 'Movie not found' });
        res.send(results); // return all matching movies
    });
});

// --- Serve frontend ---
app.use(express.static(path.join(__dirname, 'public')));
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// --- Start server ---
app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
