const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.static('public'));

app.get('/test', (req, res) => {
    res.send('<h1>Server funktioniert</h1>');
});

app.use((req, res) => {
    res.status(404).send('<h1>Seite nicht gefunden</h1>');
});

app.listen(PORT, () => {
    console.log('-'.repeat(40));
    console.log('SERVER STARTET');
    console.log('-'.repeat(40));
    console.log('Oeffne: http://localhost:3000');
    console.log('Test: http://localhost:3000/test');
    console.log('-'.repeat(40));
});