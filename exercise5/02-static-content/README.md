### 2. Übungsanleitung: Bereitstellung statischer Inhalte mit Express.js

#### Ziel der Übung:
Verstehen, wie ein Webserver so konfiguriert wird, dass er statische Inhalte bereitstellt, und erfahren, wie diese Inhalte von Clients abgerufen werden.

#### Voraussetzungen:
- Grundkenntnisse in JavaScript, Node.js und Express.js.
- Grundlegendes Verständnis von HTTP-Requests und -Responses.

#### Schritte:

1. **Projektstruktur einrichten**:
    - Erstellen Sie ein Verzeichnis für das Projekt:
      ```bash
      mkdir static-content-example
      cd static-content-example
      npm init -y
      ```
    - Installieren Sie Express:
      ```bash
      npm install express
      ```

2. **Statische Dateien vorbereiten**:
    - Erstellen Sie einen Ordner `public` im Projektverzeichnis, der Ihre statischen Dateien enthält.
    - Legen Sie eine HTML-Datei `index.html` in den `public`-Ordner mit folgendem Beispielinhalt an:
      ```html
      <!DOCTYPE html>
      <html lang="en">
      <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Statische Inhalte</title>
          <link rel="stylesheet" href="style.css">
      </head>
      <body>
          <h1>Willkommen zu statischen Inhalten!</h1>
          <p>Dies ist eine statische HTML-Datei, die vom Express-Server bereitgestellt wird.</p>
          <img src="image.jpg" alt="Beispielbild">
      </body>
      </html>
      ```
    - Fügen Sie eine CSS-Datei `style.css` hinzu:
      ```css
      body {
          font-family: Arial, sans-serif;
          text-align: center;
      }
      img {
          max-width: 300px;
      }
      ```
    - Platzieren Sie ein Beispielbild `image.jpg` im `public`-Ordner.

3. **Express-Server konfigurieren**:
    - Erstellen Sie eine Datei `server.js` im Hauptverzeichnis mit folgendem Inhalt:
      ```javascript
      const express = require('express');
      const path = require('path');
      const app = express();
      const PORT = 3000;

      // Statischen Ordner definieren
      app.use(express.static(path.join(__dirname, 'public')));

      // Zusätzliche Route für das Verständnis
      app.get('/about', (req, res) => {
          res.send('<h2>About Page</h2><p>Dies ist eine statische HTML-Seite, die serverseitig bereitgestellt wird.</p>');
      });

      app.listen(PORT, () => {
        console.log(`Server läuft unter http://localhost:${PORT}`);
      });
      ```
    - Erläuterung:
      - **app.get(..)**: verarbeitet GET-Request

4. **Server starten**:
    - Starten Sie den Server mit:
      ```bash
      node server.js
      ```

5. **Anwendung testen**:
    - Öffnen Sie Ihren Webbrowser und navigieren Sie zu `http://localhost:3000`. Sie sollten die `index.html`-Datei mit dem Beispielbild und der CSS-Datei sehen.
    - Testen Sie auch die URL `http://localhost:3000/about`, um die serverseitige Route zu überprüfen.

#### Erklärung:
- Die Middleware `express.static()` teilt Express mit, dass alle Dateien im angegebenen Verzeichnis als statische Dateien bereitgestellt werden.
- Der Server liefert bei einer Anfrage die Dateien direkt aus dem `public`-Ordner, ohne dass zusätzliche Logik erforderlich ist.
- Die Route `/about` zeigt, wie Sie serverseitige HTML-Antworten ohne statische Dateien bereitstellen können.

#### Erweiterung:
- **Erstellen Sie eine `contact.html`-Seite** und prüfen Sie, ob diese über `http://localhost:3000/contact.html` zugänglich ist.
- **Verwendung mehrerer Verzeichnisse**: Fügen Sie einen weiteren statischen Ordner hinzu, um zu sehen, wie Express mit mehreren Verzeichnissen umgeht:
  ```javascript
  app.use('/assets', express.static(path.join(__dirname, 'assets')));
  ```

#### Reflexionsfragen:
- Was passiert, wenn Sie eine Datei anfordern, die im `public`-Ordner nicht existiert?
- Welche Sicherheitsmaßnahmen sollten Sie ergreifen, wenn Sie statische Inhalte bereitstellen, um den Zugriff auf sensible Dateien zu verhindern?

Diese Übung bietet einen soliden Einstieg in das Bereitstellen von statischen Inhalten mit Express.js und hilft Ihnen zu verstehen, wie ein Webserver grundlegende Ressourcen bereitstellt.

Bitte setzen Sie nun mit der [nächsten Anleitung](../03-static-website) fort.