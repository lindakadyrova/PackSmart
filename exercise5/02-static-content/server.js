const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Statischen Ordner definieren
app.use(express.static(path.join(__dirname, 'public')));
app.use('/assets', express.static(path.join(__dirname, 'assets')));

// Zusätzliche Route für das Verständnis
app.get('/about', (req, res) => {
    res.send('<h2>About Page</h2><p>Dies ist eine statische HTML-Seite, die serverseitig bereitgestellt wird.</p>');
});

app.listen(PORT, () => {
  console.log(`Server läuft unter http://localhost:${PORT}`);

});