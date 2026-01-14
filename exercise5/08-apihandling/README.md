## Übungsanleitung: Einbindung und Nutzung externer Datenquellen

### Ziel der Übung:
Verstehen, wie externe Datenquellen in eine Webanwendung integriert und die abgerufenen Daten in der Benutzeroberfläche dargestellt werden können. In dieser Übung nutzen wir AJAX-Requests, um Daten aus einer externen API zu laden und anzuzeigen.

### Anforderungen:
- Kenntnisse in JavaScript, HTML und grundlegender Datenverarbeitung.
- Ein Texteditor und ein Webbrowser mit Entwicklertools.
- Zugriff auf einen Webserver oder lokalen Server.

### Schritte:

1. **HTML-Grundstruktur erstellen:**
   Erstellen Sie eine `index.html` Datei, die eine Benutzeroberfläche zum Abrufen und Anzeigen der Daten bereitstellt.

   ```html
   <!DOCTYPE html>
   <html lang="de">
   <head>
       <meta charset="UTF-8">
       <title>Externe Datenquelle einbinden</title>
   </head>
   <body>
       <h1>Externe Daten abrufen und anzeigen</h1>
       <button id="loadDataButton">Daten laden</button>
       <ul id="data-list"></ul>

       <script src="app.js"></script>
   </body>
   </html>
   ```

2. **AJAX-Request mit JavaScript erstellen:**
   Schreiben Sie den JavaScript-Code in die `app.js` Datei, um Daten aus einer externen API abzurufen.

   ```javascript
   document.getElementById('loadDataButton').addEventListener('click', () => {
       const url = 'https://jsonplaceholder.typicode.com/users'; // Beispiel-API

       fetch(url)
           .then(response => {
               if (!response.ok) {
                   throw new Error(`HTTP-Fehler! Status: ${response.status}`);
               }
               return response.json();
           })
           .then(data => {
               const list = document.getElementById('data-list');
               list.innerHTML = ''; // Vorherige Einträge leeren

               data.forEach(user => {
                   const listItem = document.createElement('li');
                   listItem.textContent = `${user.name} (${user.email})`;
                   list.appendChild(listItem);
               });
           })
           .catch(error => {
               console.error('Fehler beim Abrufen der Daten:', error);
               alert('Es gab einen Fehler beim Laden der Daten.');
           });
   });
   ```

3. **Erläuterung der Funktionalität:**
    - Der Button mit der ID `loadDataButton` löst beim Klicken den AJAX-Request aus.
    - Die `fetch`-Funktion wird verwendet, um Daten von der angegebenen URL zu laden.
    - Die API-Antwort wird in JSON umgewandelt und in der Liste angezeigt.

4. **Testen der Anwendung:**
    - Starten Sie einen lokalen Webserver und öffnen Sie die `index.html` Datei im Browser.
    - Klicken Sie auf den "Daten laden"-Button, um die Daten von der API abzurufen und anzuzeigen.

5. **Fehlerbehandlung und Debugging:**
    - Achten Sie auf mögliche Fehler bei der Datenübertragung, wie fehlgeschlagene Anfragen oder Probleme bei der Netzwerkverbindung.
    - Überprüfen Sie die Entwicklerkonsole des Browsers auf Fehlermeldungen und Debug-Informationen.

### Erweiterung der Übung:
- Erstellen Sie ein Suchfeld, um die geladenen Daten in Echtzeit zu filtern.
- Fügen Sie eine Sortierfunktion hinzu, um die Benutzer alphabetisch anzuordnen.
- Integrieren Sie eine Ladeanimation oder einen "Loading..."-Text, während die Daten abgerufen werden.

### Reflexionsfragen:
- Welche Vorteile bietet der Einsatz von AJAX für das Abrufen externer Datenquellen?
- Wie unterscheidet sich die Arbeit mit synchronen und asynchronen Anfragen in JavaScript?
- Welche Herausforderungen gibt es bei der Integration von Daten aus unterschiedlichen Quellen?

Diese Übung zeigt, wie externe Datenquellen nahtlos in eine Webanwendung eingebunden werden können, und bietet praktische Erfahrung in der Datenverarbeitung mit JavaScript.

Bitte setzen Sie nun mit der [nächsten Anleitung](../09-cors) fort.