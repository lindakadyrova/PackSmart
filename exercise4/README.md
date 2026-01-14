# Offline-Notizen (Basis – noch keine PWA)

Kleines Beispiel, das Notizen **lokal im Browser** speichert. **Noch keine PWA** – also kein Service Worker und kein Manifest. Dieses Beispiel dient dazu, den Mehrwert einer späteren PWA-Erweiterung sichtbar zu machen.

> **Hinweis für die Lehrveranstaltung:** Nach dem Hochladen **auf yaka veröffentlichen** und am **Smartphone testen**. Danach **Flugmodus/Offline** aktivieren und die Seite neu laden. Beobachten, was **nicht** mehr funktioniert (z. B. kein Laden der Seite), obwohl die gespeicherten Notizen weiterhin vorhanden sind.

---

## Funktionen
- Notizen anlegen und löschen  
- Speicherung im Browser über `localStorage`  
- Keine Frameworks oder externen Bibliotheken  

---

## Start
1. Dateien (`index.html`, `style.css`, `main.js`) in einen Ordner legen.  
2. Lokal öffnen oder hosten (z. B. auf yaka).  
3. Notiz erstellen → Speichern → Seite neu laden → Notiz bleibt bestehen.

---

## JSON – kurz erklärt
`localStorage` kann nur **Text** speichern. Damit komplexe Daten wie Arrays oder Objekte abgelegt werden können, wird **JSON** verwendet.

**Beispiel:**
```js
const notizen = [{ id: "1", text: "Hallo Welt" }];
const jsonText = JSON.stringify(notizen); // JS-Objekt → JSON-Text
localStorage.setItem("notes", jsonText);

// beim Laden wieder zurückwandeln:
const gespeicherteDaten = JSON.parse(localStorage.getItem("notes"));
````

**Kurz gesagt:**

* `JSON.stringify()` wandelt ein Objekt in einen Text um.
* `JSON.parse()` wandelt Text wieder in ein Objekt zurück.

**Weiterführende Quellen:**

* [MDN: JSON](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/JSON)
* [MDN: localStorage](https://developer.mozilla.org/docs/Web/API/Window/localStorage)

---

## Relevante Web-APIs (MDN)

* [`localStorage`](https://developer.mozilla.org/docs/Web/API/Window/localStorage)
* [`addEventListener`](https://developer.mozilla.org/docs/Web/API/EventTarget/addEventListener)
* [`getElementById`](https://developer.mozilla.org/docs/Web/API/Document/getElementById)

---

## Warum noch keine PWA?

Diese Version speichert Daten lokal, **cacht aber keine Assets**.
Beim **Kaltstart im Flugmodus** kann die Seite nicht geladen werden.
Das zeigt den Unterschied: erst mit einer PWA kann sie auch **offline starten**.

---

## Idee zur Erweiterung als PWA

1. Manifestdatei hinzufügen (`manifest.webmanifest`).
2. Service Worker registrieren und HTML/CSS/JS-Dateien cachen.
3. Seite erneut auf yaka testen:

    * **Smartphone öffnen**, **Flugmodus aktivieren** → sollte **trotzdem laden**.

---

## Test-Checkliste

* [ ] Auf **yaka veröffentlichen**
* [ ] Am **Smartphone** öffnen
* [ ] **Flugmodus aktivieren**
* [ ] Seite neu laden und Verhalten beobachten
* [ ] Nach PWA-Erweiterung vergleichen

---

## Lizenz

CC-BY-SA – für Lehrzwecke und Weiterverwendung in Übungen.
