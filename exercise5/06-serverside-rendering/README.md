## Übungsanleitung: Praktische Übung mit PHP und Apache (XAMPP)

### Ziel der Übung:
Erlangen eines grundlegenden Verständnisses für die serverseitige Verarbeitung und die Auslieferung von Inhalten mittels PHP und Apache (XAMPP). Diese Übung verdeutlicht die Unterschiede zwischen serverseitiger und clientseitiger Verarbeitung und zeigt, wie PHP als serverseitige Sprache in Kombination mit dem Webserver Apache verwendet wird.

### Anforderungen:
- Installation von [XAMPP](https://www.apachefriends.org/de/index.html) auf Ihrem lokalen Computer
- Grundkenntnisse in HTML und PHP
- Einfache Kenntnisse in der Verwendung eines Texteditors (z. B. Visual Studio Code, Sublime Text)

### Schritte:

1. **Installation und Einrichtung von XAMPP:**
   - Laden Sie XAMPP von der offiziellen Website herunter und installieren Sie es.
   - Starten Sie die XAMPP-Kontrollkonsole und aktivieren Sie den Apache-Webserver.

2. **Projektstruktur erstellen:**
   Erstellen Sie einen neuen Ordner für Ihre PHP-Dateien im `htdocs`-Verzeichnis von XAMPP. Dies ist das Stammverzeichnis für alle Webprojekte.
   ```
   C:\xampp\htdocs\mein-php-projekt\
   ```

3. **Erstellung eines PHP-Skripts für eine serverseitige Verarbeitung:**
   Erstellen Sie eine Datei `index.php` in Ihrem Projektordner mit folgendem Inhalt:

   ```php
   <?php
   // URL der JSON-Daten
   $json_url = 'https://jsonplaceholder.typicode.com/photos';
   
   // Initialisierung einer cURL-Sitzung
   $ch = curl_init();
   
   // cURL-Optionen setzen:
   // - CURLOPT_URL: Die URL, von der die Daten abgerufen werden sollen
   // - CURLOPT_RETURNTRANSFER: Gibt an, dass der Transfer als String zurückgegeben werden soll, anstatt direkt ausgegeben zu werden
   curl_setopt($ch, CURLOPT_URL, $json_url);
   curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);
   
   // Ausführen der cURL-Sitzung und Speichern der Antwort in $response
   $response = curl_exec($ch);
   
   // Beenden der cURL-Sitzung, um Ressourcen freizugeben
   curl_close($ch);
   
   // Umwandeln der JSON-Antwort in ein PHP-Array
   $photos = json_decode($response, true);
   
   // Überprüfen, ob die Daten erfolgreich abgerufen und als Array dekodiert wurden
   if (is_array($photos)) {
   // HTML-Titel für die Fotogalerie ausgeben
   echo "<h1>Foto Galerie</h1>";
   
       // Schleife durch jedes Foto im Array
       foreach ($photos as $photo) {
           // HTML für jedes Foto generieren und ausgeben
           // htmlspecialchars() wird verwendet, um potenzielle XSS-Schwachstellen zu vermeiden, indem spezielle Zeichen maskiert werden
           echo '<div>';
           echo '<img src="' . htmlspecialchars($photo['thumbnailUrl']) . '" alt="' . htmlspecialchars($photo['title']) . '">';
           echo '<p>' . htmlspecialchars($photo['title']) . '</p>';
           echo '</div>';
       }
   } else {
   // Fehlermeldung ausgeben, wenn die Daten nicht erfolgreich geladen wurden
   echo 'Die Fotos konnten nicht geladen werden.';
   }

   ?>
   ```
   



4. **Statische HTML-Datei hinzufügen:**
   Fügen Sie eine einfache `about.html`-Datei hinzu, um statische Inhalte zu demonstrieren:
   ```html
   <!DOCTYPE html>
   <html lang="de">
   <head>
       <meta charset="UTF-8">
       <title>Über uns</title>
   </head>
   <body>
       <h1>Willkommen auf unserer Über uns Seite</h1>
       <p>Dies ist ein statischer Inhalt, der von Apache ausgeliefert wird.</p>
   </body>
   </html>
   ```

5. **Aufruf der PHP-Seite im Browser:**
   - Starten Sie den Webserver in der XAMPP-Kontrollkonsole.
   - Öffnen Sie einen Browser und geben Sie `http://localhost/mein-php-projekt/index.php` ein, um die serverseitig generierte HTML-Seite mit den Bildern anzuzeigen.

6. **Testen der statischen HTML-Seite:**
   - Geben Sie `http://localhost/mein-php-projekt/about.html` ein, um die statische Seite zu sehen.

### Schematische Darstellung der serverseitigen Generierung:

```
[Client-Anfrage] -> [Apache Webserver] -> [PHP-Skript verarbeitet Daten] -> [Generiertes HTML] -> [Antwort an Client]
```

### Reflexionsfragen:
- Welche Vorteile hat die serverseitige Generierung von Inhalten im Vergleich zur clientseitigen Verarbeitung?
- Welche Herausforderungen könnten bei serverseitigem Rendering auftreten, insbesondere in Bezug auf Ladezeit und Serverauslastung?
- Wie würde die Performance beeinflusst, wenn große Datenmengen synchron verarbeitet werden?
- Welche Maßnahmen können getroffen werden, um die Effizienz bei serverseitigem Rendering zu verbessern?

### Erweiterung der Übung:
- Fügen Sie eine Suchfunktion hinzu, mit der Benutzer nach bestimmten Fotos suchen können.
- Implementieren Sie eine Filteroption für Fotos basierend auf Benutzereingaben.
- Analysieren Sie, wie lange die Serverantwort bei der Verarbeitung von großen Datenmengen dauert und überlegen Sie, wie diese optimiert werden könnte.

Diese Übung zeigt die Funktionsweise von PHP in Kombination mit Apache und bietet einen Einblick in serverseitiges Rendering und die Bereitstellung dynamischer Inhalte.

Bitte setzen Sie nun mit der [nächsten Anleitung](../07-data-formats) fort.