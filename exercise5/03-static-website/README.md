### 3. Übungsanleitung: Erstellung und Testen einer einfachen statischen Webseite

#### Ziel der Übung:
Erstellen einer grundlegenden statischen Webseite und deren Test auf einem lokalen Node.js-Server. Diese Übung hilft Ihnen, das Konzept des Webserver-Hostings und der Auslieferung statischer Inhalte zu verstehen.

#### Voraussetzungen:
- Grundkenntnisse in HTML, CSS und JavaScript.
- Installiertes Node.js und npm auf Ihrem Computer.

#### Schritte:

1. **Projektstruktur einrichten**:
    - Erstellen Sie ein neues Projektverzeichnis und navigieren Sie in dieses:
      ```bash
      mkdir simple-webpage
      cd simple-webpage
      ```
    - Initialisieren Sie ein npm-Projekt:
      ```bash
      npm init -y
      ```

2. **Erstellen der HTML-, CSS- und JavaScript-Dateien**:
    - Erstellen Sie im Projektverzeichnis die folgenden Dateien:
        - `index.html`
        - `style.css`
        - `script.js`

   **Inhalt der Dateien**:

   **index.html**:
   ```html
   <!DOCTYPE html>
   <html lang="en">
   <head>
       <meta charset="UTF-8">
       <meta name="viewport" content="width=device-width, initial-scale=1.0">
       <title>Simple Static Webpage</title>
       <link rel="stylesheet" href="style.css">
   </head>
   <body>
       <h1>Willkommen auf meiner einfachen Webseite</h1>
       <p>Dies ist eine Beispielseite, die statische Inhalte zeigt.</p>
       <button id="btn">Klicke mich</button>
       <script src="script.js"></script>
   </body>
   </html>
   ```

   **style.css**:
   ```css
   body {
       font-family: Arial, sans-serif;
       background-color: #f0f0f0;
       text-align: center;
       padding: 20px;
   }
   button {
       padding: 10px 20px;
       font-size: 16px;
   }
   ```

   **script.js**:
   ```javascript
   document.getElementById('btn').addEventListener('click', () => {
       alert('Button wurde geklickt!');
   });
   ```

3. **Express.js-Server einrichten**:
    - Installieren Sie Express.js:
      ```bash
      npm install express
      ```
    - Erstellen Sie eine `server.js`-Datei im Projektverzeichnis:
      ```javascript
      const express = require('express');
      const path = require('path');
      const app = express();
      const PORT = 3000;
 
      // Statisches Verzeichnis festlegen
      app.use(express.static(path.join(__dirname)));
 
      app.listen(PORT, () => {
          console.log(`Server läuft unter http://localhost:${PORT}`);
      });
      ```

4. **Server starten und testen**:
    - Starten Sie den Server:
      ```bash
      node server.js
      ```
    - Öffnen Sie Ihren Webbrowser und navigieren Sie zu `http://localhost:3000`, um Ihre einfache statische Webseite zu sehen.

#### Erweiterung der Übung:
- Fügen Sie weitere statische Dateien wie Bilder oder weitere HTML-Seiten hinzu und erweitern Sie die Navigationsstruktur.
- Implementieren Sie ein Kontaktformular und erstellen Sie eine zweite Seite, die über einen Hyperlink erreichbar ist.
- Experimentieren Sie mit weiteren Stilen und JavaScript-Funktionen, um die Interaktivität der Seite zu erhöhen.
- Bearbeiten Sie die [Projektstruktur](project-structure.md) und ordnen Sie bisherige Dateien in geeignete Ordner ein.

#### Reflexionsfragen:
- Welche Vorteile bietet das Hosten einer statischen Webseite mit einem Node.js-Server im Vergleich zur direkten Anzeige der Datei im Browser?
- Welche zusätzlichen Funktionen könnte ein Webserver bieten, um den Umgang mit statischen Inhalten zu verbessern?
- Wie könnten Sie diesen Ansatz erweitern, um eine dynamische Webseite zu erstellen?

Diese Übung hilft Ihnen, das Grundprinzip der Auslieferung von statischen Inhalten zu verstehen und bietet die Basis für die Entwicklung und das Testen von Webseiten auf einem lokalen Server.

Bitte setzen Sie nun mit der [nächsten Anleitung](../04-data-handling) fort.