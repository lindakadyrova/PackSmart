const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Statisches Verzeichnis festlegen -> wo data.json, index.html, sowie main.js liegen
app.use(express.static(path.join(__dirname, "public")));

app.listen(PORT, () => {
    console.log(`Server läuft unter http://localhost:${PORT}`);
});