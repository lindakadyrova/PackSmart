const express = require('express');
const router = express.Router();

// Dynamische Route, die aktuelle Uhrzeit anzeigt
router.get('/time', (req, res) => {
    const currentTime = new Date().toLocaleTimeString();
    res.send(`<h1>Aktuelle Uhrzeit</h1><p>Es ist ${currentTime}</p>`);
});

// Dynamische Route, die ein zufälliges Zitat anzeigt
router.get('/quote', (req, res) => {
    const quotes = [
        "Der Weg ist das Ziel.",
        "Die beste Zeit für einen Neuanfang ist jetzt.",
        "Erfolg ist die Summe kleiner Anstrengungen."
    ];
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    res.send(`<h1>Zitat des Tages</h1><p>${randomQuote}</p>`);
});

module.exports = router;
