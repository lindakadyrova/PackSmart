```html
<!-- Erweiterung der HTML-Struktur zur Anzeige der Daten -->
<!DOCTYPE html>
<html lang="de">
<head>
    <meta charset="UTF-8">
    <title>Vergleich der Datenformate</title>
</head>
<body>
    <h1>Datenformate im Vergleich: JSON, XML und CSV</h1>
    <div id="data-display"></div>
    <script src="dataProcessing.js"></script>
</body>
</html>
```

```javascript
// Erweiterte JavaScript-Snippets zur Datenanzeige in der HTML-Seite
// dataProcessing.js

// Funktion zur Anzeige von JSON-Daten
function displayJsonData(data) {
    const displayDiv = document.getElementById('data-display');
    data.forEach(item => {
        displayDiv.innerHTML += `<p>Name: ${item.name}, Alter: ${item.age}, Beruf: ${item.occupation}</p>`;
    });
}

// Funktion zur Anzeige von XML-Daten
function displayXmlData(data) {
    const displayDiv = document.getElementById('data-display');
    const persons = data.querySelectorAll('person');
    persons.forEach(person => {
        const name = person.querySelector('name').textContent;
        const age = person.querySelector('age').textContent;
        const occupation = person.querySelector('occupation').textContent;
        displayDiv.innerHTML += `<p>Name: ${name}, Alter: ${age}, Beruf: ${occupation}</p>`;
    });
}

// Funktion zur Anzeige von CSV-Daten
function displayCsvData(text) {
    const displayDiv = document.getElementById('data-display');
    const rows = text.split('\n').slice(1); // Erste Zeile ignorieren (Header)
    rows.forEach(row => {
        const [name, age, occupation] = row.split(',');
        displayDiv.innerHTML += `<p>Name: ${name}, Alter: ${age}, Beruf: ${occupation}</p>`;
    });
}

// Daten abrufen und verarbeiten
fetch('data.json')
    .then(response => response.json())
    .then(data => displayJsonData(data));

fetch('data.xml')
    .then(response => response.text())
    .then(str => new DOMParser().parseFromString(str, "text/xml"))
    .then(data => displayXmlData(data));

fetch('data.csv')
    .then(response => response.text())
    .then(text => displayCsvData(text));
```

### Zusätzliche Reflexionsfragen:
- **Wie verändert sich die Performance der Anwendung, wenn Sie große Datenmengen in den Formaten JSON, XML und CSV laden?**
- **Welche Schritte müssten unternommen werden, um die Daten in einer benutzerfreundlichen Oberfläche darzustellen, z.B. in einer sortierbaren Tabelle?**
- **Welche Herausforderungen könnten bei der Erweiterung der Datenstruktur (z.B. verschachtelte Objekte in JSON oder komplexere XML-Strukturen) auftreten?**

### Praktische Erweiterung:
- **Datenvalidierung**: Implementieren Sie eine einfache Überprüfung der Daten, um sicherzustellen, dass alle benötigten Felder in jedem Datensatz vorhanden sind, bevor sie angezeigt werden.
- **Benutzeroberfläche**: Fügen Sie eine Dropdown-Auswahl hinzu, mit der der Benutzer das Datenformat auswählen kann, das er anzeigen möchte.
- **Dynamische Updates**: Verwenden Sie `setInterval`, um die Daten automatisch in festgelegten Abständen neu zu laden und die Anzeige zu aktualisieren.
