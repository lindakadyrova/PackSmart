### Übungsanleitung: Einführung in Webserver und den HTTP-Request-Response-Zyklus

#### Ziel der Übung:
Ein grundlegendes Verständnis des HTTP-Request-Response-Zyklus zu erlangen und zu verstehen, wie Webserver Anfragen von Clients verarbeiten und entsprechende Antworten zurücksenden. Diese Übung dient als Fundament für das Verständnis der Webkommunikation.

#### Anforderungen:
- Grundkenntnisse in HTML und Webentwicklung.
- Ein Texteditor und ein Webbrowser.
- Node.js als lokaler Server (Installation bereits erfolgt).

#### Schritte:

1. **Grundlegende Theorie verstehen:**
    - Ein Webserver ist eine Software, die Anfragen (Requests) von Clients (z.B. Webbrowsern) entgegennimmt und Antworten (Responses) zurücksendet.
    - Diese Kommunikation erfolgt über das HTTP(S)-Protokoll. Ein HTTP-Request kann verschiedene Methoden haben (z.B. GET, POST), die bestimmen, welche Aktion der Server ausführen soll.
    - Der Server verarbeitet die Anfrage, erstellt eine Antwort und sendet sie zurück an den Client, der diese dann anzeigt.

2. **Erstellen Sie eine einfache statische HTML-Datei:**
    - Legen Sie eine Datei `index.html` im Projektordner an und fügen Sie den folgenden Inhalt hinzu:

      ```html
      <!DOCTYPE html>
      <html lang="de">
      <head>
          <meta charset="UTF-8">
          <title>Einführung in Webserver</title>
      </head>
      <body>
          <h1>Willkommen auf meiner einfachen Webseite!</h1>
          <p>Dies ist eine Demonstration einer statischen HTML-Datei, die von einem Webserver bereitgestellt wird.</p>
      </body>
      </html>
      ```

3. **Node.js als lokalen Server einrichten:**
    - **Grundgerüst des Servers erstellen:** Erstellen Sie eine Datei `server.js` im Projektordner und starten Sie mit dem Import der notwendigen Module:

      ```javascript
      const http = require('http');
      const fs = require('fs');
      const path = require('path');
      ```

    - **Server-Logik einrichten:** Erstellen Sie den HTTP-Server mit einer grundlegenden Routing-Logik:

      ```javascript
      const server = http.createServer((req, res) => {
          // Überprüfen Sie, ob die Anfrage die Startseite betrifft
          if (req.url === '/' || req.url === '/index.html') {
              fs.readFile(path.join(__dirname, 'index.html'), (err, data) => {
                  if (err) {
                      // Fehlerbehandlung und Rückgabe einer Fehlermeldung
                      res.writeHead(500, { 'Content-Type': 'text/plain' });
                      res.end('Serverfehler');
                  } else {
                      // Rückgabe der HTML-Datei an den Client
                      res.writeHead(200, { 'Content-Type': 'text/html' });
                      res.end(data);
                  }
              });
          } else {
              // Rückgabe einer 404-Seite, wenn die URL nicht gefunden wird
              res.writeHead(404, { 'Content-Type': 'text/plain' });
              res.end('Seite nicht gefunden');
          }
      });
      ```

    - **Port und Server-Start definieren:**

      ```javascript
      const PORT = 3000;
      server.listen(PORT, () => {
          console.log(`Server läuft auf http://localhost:${PORT}`);
      });
      ```

4. **Server starten:**
    - Öffnen Sie ein Terminal, navigieren Sie zu Ihrem Projektordner und führen Sie den folgenden Befehl aus, um den Server zu starten:

      ```bash
      node server.js
      ```

5. **Testen Sie Ihre Anwendung:**
    - Öffnen Sie einen Webbrowser und geben Sie die URL `http://localhost:3000` ein. Die HTML-Seite sollte angezeigt werden.
    - **Zwischenschritte zur Veranschaulichung:**
        - Verändern Sie den Inhalt der `index.html` und laden Sie die Seite neu, um zu beobachten, wie sich die Änderungen auf die Response auswirken.
        - Überprüfen Sie den Server-Log im Terminal, um zu sehen, wie der Request verarbeitet wird.
        - Rufen Sie eine ungültige URL wie `http://localhost:3000/about` auf, um die 404-Antwort zu testen.

#### Reflexionsfragen:
- Was passiert, wenn Sie eine andere URL aufrufen, die der Server nicht kennt (z.B. `http://localhost:3000/about`)?
- Welche HTTP-Statuscodes sind Ihnen bekannt, und was bedeuten sie? (Hinweis: In dieser Übung wurden `200` und `404` verwendet.)

#### Weiterführende Überlegungen:
- Experimentieren Sie mit verschiedenen HTTP-Methoden wie `POST` oder `PUT` und überlegen Sie, wie der Server darauf reagieren könnte.
- Überlegen Sie, wie Sie den Code verbessern könnten, um CSS-Dateien oder andere Assets bereitzustellen.
- Wie könnte der Server angepasst werden, um auf unterschiedliche Dateitypen (z.B. CSS, JavaScript) zu reagieren und die richtigen Content-Types zurückzugeben?

Diese Anleitung bildet die Grundlage für ein grundlegendes Verständnis von Webservern und dem HTTP-Request-Response-Zyklus.

Bitte setzen Sie nun mit der [nächsten Anleitung](../02-static-content) fort.