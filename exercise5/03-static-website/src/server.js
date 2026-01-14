const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Statisches Verzeichnis festlegen
app.use(express.static(path.join(__dirname)));

app.listen(PORT, () => {
    console.log(`Server läuft unter http://localhost:${PORT}`);
});