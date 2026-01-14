// server.js
const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();

// CORS für ALLE erlauben 
app.use(cors());

// Statische Dateien servieren
app.use(express.static(__dirname));

// API Route
app.get('/data', (req, res) => {
  res.json({ message: 'CORS-Anfrage erfolgreich!' });
});

// HTML Route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'client.html'));
});

app.listen(3000, () => {
  console.log('Alles auf: http://localhost:3000');
  console.log('HTML: http://localhost:3000/');
  console.log('API:  http://localhost:3000/data');
});