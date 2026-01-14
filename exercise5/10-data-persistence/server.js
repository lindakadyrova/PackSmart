const express = require('express');
const fs = require('fs');
const path = require('path');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware zur Verarbeitung von POST-Daten
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());

// Statisches Verzeichnis bereitstellen
app.use(express.static(path.join(__dirname, 'public')));

// Route zur Bearbeitung der Datenquelle
app.post('/addCity', (req, res) => {
    const newCity = {
        name: req.body.cityName,
        population: Number(req.body.population),
    };

    // JSON-Datenquelle einlesen
    fs.readFile('data/cities.json', 'utf8', (err, data) => {
        if (err) {
            return res.status(500).send('Fehler beim Lesen der Datenquelle');
        }
        const cities = JSON.parse(data);
        cities.push(newCity);

        // JSON-Datenquelle aktualisieren
        fs.writeFile('data/cities.json', JSON.stringify(cities, null, 2), (err) => {
            if (err) {
                return res.status(500).send('Fehler beim Schreiben der Datenquelle');
            }
            res.send('Stadt erfolgreich hinzugefügt');
        });
    });
});

app.get('/time', (req, res) => {
    const currentTime = new Date().toLocaleTimeString();
    res.send(`<h1>Aktuelle Uhrzeit</h1><p>Es ist ${currentTime}</p>`);
});

app.listen(PORT, () => {
    console.log(`Server läuft auf http://localhost:${PORT}`);
});
