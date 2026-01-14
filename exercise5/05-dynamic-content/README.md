## Übungsanleitung: Verarbeitung von statischen und dynamischen Inhalten

### Ziel der Übung:
Verstehen und Unterscheiden von statischen und dynamischen Inhalten in Webanwendungen sowie die praktische Umsetzung beider Inhalte mit Node.js und Express.js.

### Anforderungen:
- Grundkenntnisse in HTML, CSS und JavaScript
- Installiertes Node.js und npm
- Basiswissen über Express.js

### Schritte:

1. **Projektstruktur erweitern**:
   Legen Sie eine ordentliche Projektstruktur an oder erweitern Sie die vorhandene Struktur:
   ```
   project-root/
   ├── public/
   │   ├── index.html
   │   └── about.html
   ├── src/
   │   ├── routes/
   │   │   ├── staticRoutes.js
   │   │   └── dynamicRoutes.js
   │   └── app.js
   ├── .env
   ├── package.json
   └── README.md
   ```

2. **Statische Inhalte bereitstellen**:
   Platzieren Sie HTML-Dateien wie `index.html` und `about.html` im `public/`-Ordner. Diese Dateien werden direkt vom Server ausgeliefert, ohne dass eine serverseitige Verarbeitung erfolgt.

   Beispiel für `about.html`:
   ```html
   <!DOCTYPE html>
   <html lang="de">
   <head>
       <meta charset="UTF-8">
       <title>Über uns</title>
   </head>
   <body>
       <h1>Über uns</h1>
       <p>Dies ist eine statische Seite mit Informationen über unser Team.</p>
   </body>
   </html>
   ```

3. **Express.js konfigurieren**:
   Erstellen oder aktualisieren Sie `app.js`, um den `public/`-Ordner als statischen Inhalt zu definieren und dynamische Routen zu integrieren:
   ```javascript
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
   ```
   
   - zum Testen [http://localhost:<ihr port>/dynamic/time](http://localhost:3000/dynamic/time)  

4. **Statische und dynamische Routen implementieren**:
   - **Statische Inhalte** werden automatisch vom `public/`-Ordner bereitgestellt.
   - Erstellen Sie eine Datei `dynamicRoutes.js` im Ordner `src/routes/`:
     ```javascript
     const express = require('express');
     const router = express.Router();

     // Dynamische Route, die aktuelle Uhrzeit anzeigt
     router.get('/time', (req, res) => {
         const currentTime = new Date().toLocaleTimeString();
         res.send(`<h1>Aktuelle Uhrzeit</h1><p>Es ist ${currentTime}</p>`);
     });

     // Dynamische Route, die ein zufälliges Zitat anzeigt
     router.get('/quote', (req, res) => {
         const quotes = [
             "Der Weg ist das Ziel.",
             "Die beste Zeit für einen Neuanfang ist jetzt.",
             "Erfolg ist die Summe kleiner Anstrengungen."
         ];
         const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
         res.send(`<h1>Zitat des Tages</h1><p>${randomQuote}</p>`);
     });

     module.exports = router;
     ```

5. **Server starten und testen**:
   Starten Sie den Server über das Terminal:
   ```bash
   node src/app.js
   ```
   Besuchen Sie `http://localhost:3000/about.html`, um den statischen Inhalt zu sehen, und `http://localhost:3000/dynamic/time` oder `http://localhost:3000/dynamic/quote`, um den dynamischen Inhalt zu testen.


   Sollte Ihnen eine Fehlermeldung erscheinen 'module not found', prüfen Sie, ob im package.json die notwendigen dependencies hinterlegt haben. Durch folgenden Befehl wird das noch fehlende Paket nachinstalliert und bei package.json die notwendige dependency hinzufügt.

```bash
  npm install dotenv
```

### Unterschiede zwischen statischen und dynamischen Inhalten:
- **Statische Inhalte** sind unveränderlich und werden direkt aus dem Dateisystem ausgeliefert. Sie eignen sich für feste Seiten wie "Über uns" oder "Kontakt".
- **Dynamische Inhalte** werden zur Laufzeit generiert und können auf Benutzerinteraktionen, Datenbankabfragen oder andere Faktoren reagieren. Sie sind ideal für Anwendungen, die sich häufig ändernde Daten oder personalisierte Inhalte benötigen.

### Erweiterung der Übung:
- **Datenbankanbindung**: Binden Sie eine einfache Datenbank (z.B. SQLite oder MongoDB) an, um dynamische Inhalte aus einer Datenquelle zu laden.
- **Template-Engines**: Implementieren Sie serverseitiges Rendering mit einer Template-Engine wie Pug oder EJS, um die Darstellung dynamischer Daten zu verbessern.
- **Interaktive Inhalte**: Fügen Sie Formulare hinzu, mit denen Benutzer neue Zitate eingeben können, und speichern Sie diese temporär oder dauerhaft.

### Reflexionsfragen:
- Was sind die Hauptvorteile von statischen Inhalten im Vergleich zu dynamischen Inhalten?
- Wie könnten dynamische Inhalte die Performance des Servers beeinflussen, wenn sie schlecht optimiert sind?

Bitte setzen Sie nun mit der [nächsten Anleitung](../06-serverside-rendering) fort.