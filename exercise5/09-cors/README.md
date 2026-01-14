## Übungsanleitung: CORS und Sicherheitskonzepte im Web

### Ziel der Übung:
Verstehen, was Cross-Origin Resource Sharing (CORS) ist, warum es notwendig ist und wie es implementiert wird, um den sicheren Zugriff auf Webressourcen von verschiedenen Domänen zu ermöglichen. Ein Einblick in grundlegende Sicherheitskonzepte im Web wird ebenfalls gegeben.

### Anforderungen:
- Grundkenntnisse in HTTP-Requests und Webentwicklung.
- Ein Texteditor und ein Webserver für Testzwecke.

### Schritte:

1. **Grundlagen von CORS verstehen:**
    - Recherchieren Sie, was CORS ist und warum es notwendig ist. CORS ermöglicht es einem Server, bestimmte Domänen zu spezifizieren, die Zugriff auf Ressourcen haben, und verhindert so Sicherheitsprobleme wie Cross-Site Request Forgery (CSRF).
    - Erläutern Sie den Unterschied zwischen Same-Origin-Policy und Cross-Origin-Anfragen.
    - Erforschen Sie die wichtigsten HTTP-Header für CORS:
        - `Access-Control-Allow-Origin`
        - `Access-Control-Allow-Methods`
        - `Access-Control-Allow-Headers`

2. **Ein einfaches CORS-Beispiel erstellen:**
   Erstellen Sie eine einfache API mit Node.js und Express, die CORS-Header sendet.

   ```javascript
   // server.js
   const express = require('express');
   const cors = require('cors');
   const app = express();

   // Middleware zur Aktivierung von CORS
   app.use(cors({
     origin: 'http://localhost:5500', // Erlaubt nur Anfragen von dieser URL
     methods: 'GET,POST'
   }));

   app.get('/data', (req, res) => {
     res.json({ message: 'CORS-Anfrage erfolgreich!' });
   });

   app.listen(3000, () => {
     console.log('Server läuft auf http://localhost:3000');
   });
   ```

3. **Client-seitige Implementierung:**
   Erstellen Sie eine `client.html` Datei, die Daten von dieser API abruft.

   ```html
   <!DOCTYPE html>
   <html lang="de">
   <head>
       <meta charset="UTF-8">
       <title>CORS-Client</title>
   </head>
   <body>
       <button id="fetchData">Daten abrufen</button>
       <div id="responseContainer"></div>

       <script>
           document.getElementById('fetchData').addEventListener('click', () => {
               fetch('http://localhost:3000/data')
                   .then(response => response.json())
                   .then(data => {
                       document.getElementById('responseContainer').innerText = data.message;
                   })
                   .catch(error => console.error('Fehler:', error));
           });
       </script>
   </body>
   </html>
   ```

4. **CORS-Fehler simulieren:**
    - Entfernen oder ändern Sie den `Access-Control-Allow-Origin` Header in der Server-Datei und beobachten Sie, wie der Browser die Anfrage blockiert.
    - Dokumentieren Sie die CORS-Fehlermeldung, die im Browser angezeigt wird, und erklären Sie, warum sie auftritt.

5. **Weitere Sicherheitskonzepte im Web erforschen:**
    - **CSRF (Cross-Site Request Forgery)**: Erläutern Sie, wie CSRF funktioniert und warum es gefährlich ist.
    - **Content Security Policy (CSP)**: Erklären Sie, wie eine CSP hilft, die Ausführung von nicht vertrauenswürdigem Code zu verhindern.
    - **HTTPS**: Beschreiben Sie die Vorteile von HTTPS und warum es für die Sicherheit von Datenübertragungen wichtig ist.

### Reflexionsfragen:
- Was ist der Zweck des `Access-Control-Allow-Origin` Headers?
- Welche Sicherheitsrisiken können durch unsachgemäße CORS-Konfiguration entstehen?
- Wie kann CORS sicher implementiert werden, um den Zugriff zu kontrollieren?

### Erweiterung der Übung:
- Implementieren Sie ein Beispiel mit spezifischen Headern und Methoden, die nur bestimmten Client-Anfragen erlauben.
- Erstellen Sie eine serverseitige CORS-Konfiguration, die für verschiedene Umgebungen (Entwicklung, Produktion) angepasst ist.
- Simulieren Sie verschiedene Sicherheitsbedrohungen und testen Sie, wie CORS und andere Sicherheitsmaßnahmen sie verhindern.

Diese Übung hilft Ihnen, die Bedeutung von CORS und grundlegende Sicherheitskonzepte für Webanwendungen zu verstehen und praktisch anzuwenden.

Bitte setzen Sie nun mit der [nächsten Anleitung](../10-data-persistence) fort.