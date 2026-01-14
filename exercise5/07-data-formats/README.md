## Übungsanleitung: Datenformate im Vergleich: JSON, XML und CSV

### Ziel der Übung:
Verstehen der Unterschiede, Vor- und Nachteile sowie der Einsatzmöglichkeiten der gängigen Datenformate JSON, XML und CSV. Diese Übung hilft Ihnen, die jeweiligen Vorzüge und Grenzen dieser Formate kennenzulernen und zu entscheiden, welches Format für bestimmte Anwendungsfälle am besten geeignet ist.

### Anforderungen:
- Grundkenntnisse in Webentwicklung und Programmierung
- Zugang zu einem Texteditor und einem Webbrowser

### Schritte:

1. **Einführung in die Formate:**
    - **JSON (JavaScript Object Notation)**:
        - Ein einfaches, leicht lesbares Datenformat, das häufig für Web-APIs verwendet wird.
        - Struktur: Key-Value-Paare, die in geschweiften Klammern `{}` enthalten sind.
        - Beispiel:
          ```json
          {
            "name": "Max Mustermann",
            "age": 30,
            "occupation": "Ingenieur"
          }
          ```
    - **XML (Extensible Markup Language)**:
        - Ein flexibles Format zur Darstellung hierarchischer Datenstrukturen, jedoch weniger leicht lesbar als JSON.
        - Struktur: Elemente mit Öffnungs- und Schließ-Tags.
        - Beispiel:
          ```xml
          <person>
            <name>Max Mustermann</name>
            <age>30</age>
            <occupation>Ingenieur</occupation>
          </person>
          ```
    - **CSV (Comma-Separated Values)**:
        - Ein einfaches Format, das sich gut für tabellarische Daten eignet.
        - Struktur: Jede Zeile entspricht einem Datensatz, Werte sind durch Kommas getrennt.
        - Beispiel:
          ```csv
          name,age,occupation
          Max Mustermann,30,Ingenieur
          ```

2. **Erstellen einer Vergleichstabelle:**
    - Erstellen Sie eine Tabelle, die JSON, XML und CSV gegenüberstellt und die Vor- und Nachteile auflistet:
   
      | Merkmal         | JSON                                | XML                                   | CSV                             |
      |-----------------|--------------------------------------|---------------------------------------|---------------------------------|
      | Lesbarkeit      | Menschlich und maschinenlesbar       | Maschinenlesbar, schwerer für Menschen | Einfach für Menschen, aber weniger flexibel |
      | Datenstruktur   | Hierarchisch und flexibel            | Sehr flexibel, unterstützt Hierarchien | Tabellarisch, keine Hierarchien |
      | Größe           | Kompakter als XML                    | Größer wegen Tags                     | Sehr kompakt                     |
      | Verwendung      | Web-APIs, Datenübertragung           | Konfiguration, komplexe Datenstrukturen | Import/Export in Tabellenkalkulationen |

3. **Praktische Übung:**
    - Erstellen Sie drei separate Dateien `data.json`, `data.xml` und `data.csv` und speichern Sie darin dieselben Datensätze.
    - Implementieren Sie ein JavaScript-Skript, das die drei Dateien liest und die Daten in der Konsole ausgibt.
    - Rufen Sie Ihre HTML Seite mittels http://localhost:3000/users.html auf
    - Beispielcode zur Verarbeitung von JSON:
      ```javascript
      fetch('data.json')
        .then(response => response.json())
        .then(data => console.log(data));
      ```
    - Beispielcode zur Verarbeitung von XML:
      ```javascript
      fetch('data.xml')
        .then(response => response.text())
        .then(str => new DOMParser().parseFromString(str, "text/xml"))
        .then(data => {
          const name = data.querySelector("name").textContent;
          console.log(name);
        });
      ```
    - Beispielcode zur Verarbeitung von CSV:
      ```javascript
      fetch('data.csv')
        .then(response => response.text())
        .then(text => {
          const rows = text.split("\n");
          rows.forEach(row => {
            const columns = row.split(",");
            console.log(columns);
          });
        });
      ```
 ![node-client-server.png](node-client-server.png)

4. **Analyse der Vor- und Nachteile:**
    - Diskutieren Sie die Unterschiede in der Handhabung der Formate:
        - Wie einfach war es, die Formate zu verarbeiten?
        - Welche Formate sind lesbarer und kompakter?
        - Welche Herausforderungen traten bei der Verarbeitung der Daten auf?

5. **Reflexionsfragen:**
    - In welchem Szenario würden Sie JSON einem der anderen Formate vorziehen?
    - Welche Vorteile bietet XML bei komplexen Datenstrukturen?
    - Wann wäre CSV die beste Wahl für die Datenübertragung?

### Erweiterung der Übung:
- Fügen Sie weitere Felder zu den Beispieldaten hinzu (z. B. Adresse, Telefonnummer) und überprüfen Sie, wie sich dies auf die Dateigröße und Lesbarkeit auswirkt.
- Entwickeln Sie ein einfaches Frontend, das die Daten aus den verschiedenen Formaten lädt und in einer Tabelle anzeigt.

Diese Übung ermöglicht es Ihnen, die Stärken und Schwächen der gängigen Datenformate kennenzulernen und zu verstehen, wie diese in der Webentwicklung eingesetzt werden können.

Bitte setzen Sie nun mit der [nächsten Anleitung](../08-apihandling) fort.