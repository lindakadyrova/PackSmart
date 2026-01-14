const express = require('express');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const formRoutes = require('./routes/formRoutes');

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware zur Verarbeitung von Formulardaten
app.use(bodyParser.urlencoded({ extended: true }));

// Bereitstellung des statischen Inhalts
app.use(express.static('public'));

// Formulareinreichung über separate Routen
app.use('/form', formRoutes);

app.listen(PORT, () => {
    console.log(`Server läuft auf http://localhost:${PORT}`);
});
