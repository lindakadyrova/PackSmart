
const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
    // Überprüfen Sie, ob die Anfrage die Startseite betrifft
    if (req.url === '/' || req.url === '/index.html') {
        fs.readFile(path.join(__dirname, 'index.html'), (err, data) => {
            if (err) {
                // Fehlerbehandlung und Rückgabe einer Fehlermeldung
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Serverfehler');
            } else {
                // Rückgabe der HTML-Datei an den Client
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(data);
            }
        });
    } else {
        // Rückgabe einer 404-Seite, wenn die URL nicht gefunden wird
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Seite nicht gefunden');
    }
});


const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server läuft auf http://localhost:${PORT}`);
});