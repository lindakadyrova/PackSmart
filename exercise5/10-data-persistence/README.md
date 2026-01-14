## Übungsanleitung: HTML-Formular zur Bearbeitung einer Datenquelle mit einem Node.js-Server

### Ziel der Übung:
Erstellen eines HTML-Formulars, mit dem neue Städte zu einer bestehenden JSON-Datenquelle hinzugefügt werden können. Ein Node.js-Server dient als Backend, um die Anfragen zu empfangen und die JSON-Daten zu aktualisieren.

### Anforderungen:
- Kenntnisse in HTML, JavaScript und Node.js.
- Ein Texteditor und Node.js zur Entwicklung und Testen der Anwendung.

### Schritte:

1. **HTML-Formular erstellen:**
   Erstellen Sie eine Datei `index.html`, die ein Formular enthält, mit dem Benutzer neue Städte hinzufügen können.

   ```html
   <!DOCTYPE html>
   <html lang="de">
   <head>
       <meta charset="UTF-8">
       <title>Stadt hinzufügen</title>
   </head>
   <body>
       <h1>Neue Stadt hinzufügen</h1>
       <form id="cityForm" method="POST" action="/addCity">
           <label for="cityName">Stadtname:</label>
           <input type="text" id="cityName" name="cityName" required>
           <br><br>
           <label for="population">Einwohnerzahl:</label>
           <input type="number" id="population" name="population" required>
           <br><br>
           <button type="submit">Stadt hinzufügen</button>
       </form>
   </body>
   </html>
   ```

2. **Node.js-Server einrichten:**
   Erstellen Sie eine Datei `server.js`, die einen Express-Server bereitstellt und die POST-Anfragen zur Bearbeitung der JSON-Daten verarbeitet.

   ```javascript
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
   ```

3. **JSON-Datenquelle vorbereiten:**
   Erstellen Sie eine `cities.json` Datei im Verzeichnis `data` mit folgendem Inhalt:

   ```json
   [
       {
           "name": "Graz",
           "population": 291000
       },
       {
           "name": "Leoben",
           "population": 25000
       }
   ]
   ```

4. **Projektstruktur:**
   Richten Sie die Verzeichnisstruktur folgendermaßen ein:
   ```
   /mein-projekt
   ├── /data
   │   └── cities.json
   ├── /public
   │   └── index.html
   ├── server.js
   └── package.json
   ```

5. **Server starten:**
   Starten Sie den Node.js-Server mit dem folgenden Befehl:
   ```bash
   node server.js
   ```

6. **Formular testen:**
   Öffnen Sie Ihren Browser und navigieren Sie zu `http://localhost:3000/index.html`. Fügen Sie eine neue Stadt über das Formular hinzu und überprüfen Sie die `cities.json` Datei, um sicherzustellen, dass die neuen Daten gespeichert wurden.

### Erweiterung der Übung:
- Implementieren Sie eine Validierung auf dem Server, um sicherzustellen, dass der Stadtname eindeutig ist.
- Fügen Sie eine Funktion hinzu, die die hinzugefügte Stadt nach erfolgreichem Hinzufügen auf der Webseite anzeigt.
- Erweitern Sie die Anwendung um eine Funktion, mit der Städte gelöscht werden können.
- Erweitern Sie dieses Beispiel auf async/await.

Diese Übung hilft Ihnen, die Grundlagen der Datenverarbeitung mit Node.js und die Nutzung von Formularen zur Manipulation von Datenquellen zu verstehen.