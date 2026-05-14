const express = require('express');
const pool = require('./db.js');
const path = require('path');
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.post('/register', async (req, res) => {
    const { name, email } = req.body;
    try {
        // MySQL uses '?' as placeholders instead of '$1, $2'
        const sql = 'INSERT INTO attendees (name, email) VALUES (?, ?)';
        await pool.execute(sql, [name, email]);
        
        res.send('<h1>Registration Successful!</h1><a href="/">Go Back</a>');
    } catch (err) {
        console.error(err);
        res.status(500).send('Database Error: ' + err.message);
    }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));