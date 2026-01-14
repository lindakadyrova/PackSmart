const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'basic', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server läuft auf http://localhost:${PORT}`);
    console.log(`Basic-Seite:    http://localhost:${PORT}/basic/index.html`);
    console.log(`Extended-Seite: http://localhost:${PORT}/extended/index.html`);
});
