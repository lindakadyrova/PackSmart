const express = require('express');
const dotenv = require('dotenv');
const staticRoutes = require('./routes/staticRoutes');
const dynamicRoutes = require('./routes/dynamicRoutes');

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

// Statische Dateien ausliefern
app.use(express.static('public'));

// Dynamische Routen einbinden
app.use('/dynamic', dynamicRoutes);

app.listen(PORT, () => {
    console.log(`Server läuft auf http://localhost:${PORT}`);
});
