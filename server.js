const express = require('express');
const mysql = require('mysql2');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware to parse JSON data from the frontend
app.use(express.json());

// Serve static files (HTML, CSS, JS, Images) from the 'portfolio.p' folder
app.use(express.static(path.join(__dirname, 'portfolio.p')));

// Set up MySQL connection using your exact TiDB Cloud details
const db = mysql.createConnection({
    host: 'gateway01.ap-southeast-1.prod.aws.tidbcloud.com', 
    user: '3r65y17ue7i5m6Y.root',
    password: 'qYsCuYpC00vThD77',
    database: 'test',
    port: 4000, 
    ssl: { minVersion: 'TLSv1.2', rejectUnauthorized: true } 
});

// Connect to the database
db.connect((err) => {
    if (err) {
        console.error('Error connecting to the database:', err);
        return;
    }
    console.log('Connected to the MySQL database.');
});

// API Endpoint to handle form submissions
app.post('/contact', (req, res) => {
    const { name, email, message } = req.body;

    const sql = 'INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)';
    
    db.query(sql, [name, email, message], (err, result) => {
        if (err) {
            console.error('Error inserting data:', err);
            res.status(500).json({ error: 'Failed to save message' });
        } else {
            res.status(200).json({ success: 'Message sent successfully' });
        }
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});