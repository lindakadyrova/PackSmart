### 4. Übungsanleitung: Datenübermittlungsmethoden und Formulare

### Ziel der Übung:
Verstehen und Vertiefen der Datenübermittlungsmethoden GET und POST sowie das Erstellen eines einfachen Formulars zur Übertragung von Daten an einen Webserver.

### Anforderungen:
- Grundkenntnisse in HTML, CSS und JavaScript
- Node.js und Express.js sollten installiert sein
- Ein Texteditor oder eine Entwicklungsumgebung wie Visual Studio Code

### Schritte:

1. **Projektstruktur erstellen**:
   - Legen Sie die grundlegende Ordnerstruktur an:
     ```
     project-root/
     ├── public/
     │   └── index.html
     ├── src/
     │   ├── routes/
     │   │   └── formRoutes.js
     │   └── app.js
     ├── .env
     ├── package.json
     ├── package-lock.json
     └── README.md
     ```

2. **npm-Projekt initialisieren**:
   - Öffnen Sie das Terminal und initialisieren Sie das Projekt:
     ```bash
     npm init -y
     npm install express dotenv body-parser
     ```

3. **Express-Server einrichten**:
   - Erstellen Sie die Datei `app.js` in `src/` und fügen Sie folgenden Inhalt hinzu:
     ```javascript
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
     ```

4. **HTML-Formular erstellen**:
   - Erstellen Sie eine `index.html` Datei im `public/`-Ordner:
     ```html
     <!DOCTYPE html>
     <html lang="de">
     <head>
         <meta charset="UTF-8">
         <title>Datenübermittlung mit Formular</title>
     </head>
     <body>
         <h1>Datenübermittlung mit GET und POST</h1>
         <form action="/form/submit" method="POST">
             <label for="name">Name:</label>
             <input type="text" id="name" name="name" required>
             <br>
             <label for="age">Alter:</label>
             <input type="number" id="age" name="age" required>
             <br>
             <button type="submit">Senden</button>
         </form>
     </body>
     </html>
     ```

5. **[Routen](routes.md) für die Datenverarbeitung erstellen**:
   - Legen Sie die Datei `formRoutes.js` im Ordner `src/routes/` an:
     ```javascript
     const express = require('express');
     const router = express.Router();

     // POST-Route zur Verarbeitung der Formulardaten
     router.post('/submit', (req, res) => {
         const { name, age } = req.body;
         res.send(`<h1>Empfangene Daten</h1><p>Name: ${name}</p><p>Alter: ${age}</p>`);
     });

     module.exports = router;
     ```

6. **Server starten und testen**:
   - Starten Sie den Server über das Terminal:
     ```bash
     node src/app.js
     ```
   - Öffnen Sie Ihren Browser und navigieren Sie zu `http://localhost:3000`, um das Formular zu sehen. Füllen Sie es aus und klicken Sie auf "Senden", um die POST-Daten an den Server zu übermitteln.

### Detaillierte Erläuterungen:

- **Middleware zur Datenverarbeitung**:
  - `body-parser` ist eine Middleware, die verwendet wird, um die Formulardaten zu analysieren und in `req.body` verfügbar zu machen.
- **Express.js**:
  - Eine minimalistische und flexible Node.js-Webanwendung für serverseitige Implementierungen, die es einfach macht, Routen und Middleware zu erstellen.
- **GET vs. POST**:
  - GET sendet Daten als URL-Parameter und ist sichtbar; POST sendet Daten im Anfragekörper, was sicherer ist.

### Erweiterung der Übung:
- Fügen Sie eine GET-Route hinzu, um Formulardaten in der URL zu übermitteln.
- Implementieren Sie eine serverseitige Validierung der Eingaben.
- Speichern Sie die empfangenen Daten in einer Datei oder einer Datenbank.

### Reflexionsfragen:
- Was passiert, wenn eine GET-Anfrage mit vielen Daten gesendet wird? Gibt es Größenbeschränkungen?
- Wie kann die Sicherheit beim Versenden sensibler Daten mit POST gewährleistet werden?

Bitte setzen Sie nun mit der [nächsten Anleitung](../05-dynamic-content) fort.