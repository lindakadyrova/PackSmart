# 🌐 Einführung in Webserver-Entwicklung mit Node.js & Express

**Von absoluten Grundlagen bis zum ersten vollständigen Mini-Projekt**

Diese Anleitung erklärt Schritt für Schritt, **wie Webserver funktionieren** und wie man mit Node.js eine moderne Webanwendung aufbaut.

---

# 1. Was macht ein Webserver eigentlich?

Ein Webserver hat **eine einzige Aufgabe**:

> Er wartet auf eingehende *HTTP-Anfragen* und sendet *HTTP-Antworten* zurück.

Der Browser kommuniziert mit dem Server über **HTTP**:

* Client ruft eine URL auf:
  `GET http://localhost:3000/index.html`
* Server antwortet:
  `200 OK + <html>…</html>`

Diese Kommunikation ist **rein textbasiert**.
Alles basiert auf *Requests* & *Responses*.

---

# 2. Erster Schritt: Ein ganz einfacher HTTP-Server

Node.js bringt ein eingebautes HTTP-Modul mit.

`server.js`:

```js
import http from 'http';

const PORT = 3000;

const server = http.createServer((req, res) => {
    console.log(`Neue Anfrage: ${req.method} ${req.url}`);

    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hallo! Dies ist eine einfache HTTP-Antwort.');
});

server.listen(PORT, () => {
    console.log(`Server läuft auf http://localhost:${PORT}`);
});
```

## `.listen()`, Port & Netzwerk

* `.listen(PORT)` startet den Server und **bindet** ihn an den Port.
* Ein Port ist wie eine „Türnummer“ für Netzwerk-Programme.
* Typische Ports:

    * 80 (HTTP)
    * 443 (HTTPS)
    * 3000 (Development)
* `http://localhost:3000`

Browser ruft an → Server antwortet.

---

# 3. Dateien lesen: `fs` und `path`

Webserver müssen Dateien ausliefern (HTML, CSS, JS, Bilder).

Dafür gibt es das Node-Modul **fs**:

* `fs.readFile()` → Datei einlesen
* `fs.writeFile()` → Datei speichern

`path` sorgt dafür, dass Dateipfade korrekt zusammengesetzt werden.

Beispiel:

```js
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const filePath = path.join(__dirname, 'public', 'index.html');

fs.readFile(filePath, (err, data) => {
    if (err) {
        console.error(err);
    } else {
        console.log(data.toString());
    }
});
```

---

# 4. Warum Express?

Der eingebaute HTTP-Server ist **sehr low-level**.

Express macht alles einfacher:

* Routing (`GET /hello`, `POST /api/...`)
* Static File Serving
* Middleware
* Parameterverarbeitung
* Modularisierung
* sauberer Code

---

# 5. Express installieren & initialisieren

```bash
npm init -y
npm install express dotenv
```

`server.js`:

```js
import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express(); // Express in Variable speichern
const PORT = process.env.PORT || 3000;
```

**dotenv lädt Konfiguration aus `.env`:**

`.env`:

```
PORT=3000
API_KEY=123456
```

Damit halten wir Schlüssel, Ports, Passwörter **aus dem Code heraus**.

---

# 6. Express `.listen()`

```js
app.listen(PORT, () => {
    console.log(`Server läuft auf http://localhost:${PORT}`);
});
```

Es ist ähnlich wie beim HTTP-Modul – aber Express verwaltet selbständig die interne Logik.

---

# 7. Express-Routing: `.get()`, `.post()`, …

## `.get()`

```js
app.get('/hello', (req, res) => {
    res.send('Hallo von Express!');
});
```

* Route path: `/hello`
* HTTP method: `GET`
* Handler erhält `(req, res)` und entscheidet welcher Response zurückgegeben wird.

URL im Browser:

```
http://localhost:3000/hello
```

→ Route wird ausgeführt.

## `.post()`

```js
app.post('/login', (req, res) => {
    res.json({ message: 'Sie haben eine POST-Anfrage gesendet.' });
});
```

POST-Requests werden typischerweise von Formularen oder JavaScript (`fetch`, `axios`, etc.) gesendet.

## Wie werden Routen aufgerufen?

* Browser öffnet `/hello` → GET
* JavaScript (Frontend) ruft `fetch("/login", { method: "POST" })` → POST
* Express prüft:

    1. Stimmt HTTP-Methode (`GET`, `POST`)?
    2. Stimmt die Route (`/hello`, `/login`)?
    3. Dann wird *genau dieser Handler* ausgeführt.

keine Route gefunden, Express kann ein `404 Not Found` ausliefern.

---

# 8. Statische Dateien ausliefern: `.static()`

Alle Dateien in einem Ordner zugänglich machen:

```js
app.use(express.static('public'));
```

Ist in `public/` eine Datei `index.html`, so wird sie automatisch erreichbar über:

```
http://localhost:3000/index.html
```

> Das ist eine **statische Route**:
> Immer dieselbe Antwort – Datei wird unverändert ausgeliefert.

---

# 9. Dynamische Routen

Antwort hängt vom Request ab.

Beispiel JSON:

```js
app.get('/api/info', (req, res) => {
    res.json({
        time: new Date().toISOString(),
        userAgent: req.headers['user-agent']
    });
});
```

→ Ausgabe hängt davon ab, wer die Anfrage stellt.

---

# 10. Router in separaten Modulen

Ordnerstruktur:

```
project/
├─ server.js
├─ routes/
│  └─ weatherRouter.js
└─ public/
   └─ ...
```

`routes/weatherRouter.js`:

```js
import { Router } from 'express';

const router = Router();

router.get('/today', (req, res) => {
    res.json({ weather: 'sunny', temp: 25 });
});

router.get('/tomorrow', (req, res) => {
    res.json({ weather: 'rainy', temp: 17 });
});

export default router;
```

`server.js`:

```js
import express from 'express';
import weatherRouter from './routes/weatherRouter.js';

const app = express();
app.use('/api/weather', weatherRouter);
```

**Wie greifen die Routen?**

1. Express erhält Request: `/api/weather/today`
2. `app.use('/api/weather', weatherRouter)` prüft:
   passt `/api/weather`?
3. Dann prüft `weatherRouter`:
   gibt es dort `.get('/today')`?
4. Wenn ja → Handler wird ausgeführt.

**Damit sind Routen modular & skalierbar.**

---

# 11. Unterschied statische & dynamische Routen

| Typ           | Beispiel             | Zweck                                  |
| ------------- | -------------------- | -------------------------------------- |
| **statisch**  | `/index.html`        | Datei liefern                          |
| **dynamisch** | `/api/weather/today` | Programmierlogik, JSON, Datenbank, API |

**statisch:** Antwort liegt als Datei im Dateisystem.
**dynamisch:** Antwort wird im Code generiert und ist variabel.

---

# 12. JSON bereitstellen – Datei oder Array

## Beispiel: JSON-Objekt

`data/info.json`:

```json
{
  "name": "Kapfenberg",
  "population": 22000
}
```

Server:

```js
import fs from 'fs';
import path from 'path';

app.get('/api/info', (req, res) => {
    const filePath = path.join(process.cwd(), 'data', 'info.json');
    const jsonData = JSON.parse(fs.readFileSync(filePath));
    res.json(jsonData);
});
```

Achtung! hier geschieht zur Demonstration ein synchrones Lesen einer Datei.
Output ist *ein einzelnes JSON-Objekt*.

---

## Beispiel: JSON-Liste (Array)

`data/cities.json`:

```json
[
  { "name": "Kapfenberg", "temp": 21 },
  { "name": "Bruck/Mur", "temp": 19 }
]
```

Server:

```js
app.get('/api/cities', (req, res) => {
    const filePath = path.join(process.cwd(), 'data', 'cities.json');
    const cities = JSON.parse(fs.readFileSync(filePath));
    res.json(cities); // Liste
});
```

Frontend-Request:

```js
fetch('/api/cities')
    .then(res => res.json())
    .then(data => console.log(data));
```

---

# 13. Komplettes Minimalprojekt, das ALLE gewünschten Komponenten enthält

## Projektstruktur

```
project/
├─ server.js
├─ .env
├─ data/
│  ├─ info.json
│  └─ cities.json
├─ routes/
│  └─ weatherRouter.js
└─ public/
   ├─ index.html
   └─ script.js
```

---

## `server.js`

```js
import express from 'express';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import weatherRouter from './routes/weatherRouter.js';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

// Statische Dateien (HTML, CSS, JS)
app.use(express.static('public'));

// JSON-API 1 – Objekt
app.get('/api/info', (req, res) => {
    const filePath = path.join(process.cwd(), 'data', 'info.json');
    const json = JSON.parse(fs.readFileSync(filePath));
    res.json(json);
});

// JSON-API 2 – Liste
app.get('/api/cities', (req, res) => {
    const filePath = path.join(process.cwd(), 'data', 'cities.json');
    const list = JSON.parse(fs.readFileSync(filePath));
    res.json(list);
});

// Externes Router-Modul
app.use('/api/weather', weatherRouter);

// Server starten
app.listen(PORT, () => {
    console.log(`Server läuft auf http://localhost:${PORT}`);
});
```

---

## `routes/weatherRouter.js`

```js
import { Router } from 'express';

const router = Router();

router.get('/today', (req, res) => {
    res.json({
        date: new Date().toISOString().slice(0, 10),
        weather: 'sunny',
        temperature: 25
    });
});

router.get('/tomorrow', (req, res) => {
    res.json({
        date: new Date(Date.now() + 86400000).toISOString().slice(0, 10),
        weather: 'cloudy',
        temperature: 20
    });
});

export default router;
```

---

## `public/index.html`

```html
<!DOCTYPE html>
<html lang="de">
<head>
    <meta charset="UTF-8">
    <title>Node.js Grundlagen</title>
</head>
<body>
    <h1>Node.js Server – Übersicht</h1>

    <button id="btn-info">Info laden</button>
    <button id="btn-cities">Städte laden</button>
    <button id="btn-weather">Wetter heute</button>

    <pre id="output"></pre>

    <script src="script.js"></script>
</body>
</html>
```

---

## `public/script.js`

```js
const out = document.getElementById('output');

document.getElementById('btn-info').addEventListener('click', async () => {
    const data = await fetch('/api/info').then(r => r.json());
    out.textContent = JSON.stringify(data, null, 2);
});

document.getElementById('btn-cities').addEventListener('click', async () => {
    const data = await fetch('/api/cities').then(r => r.json());
    out.textContent = JSON.stringify(data, null, 2);
});

document.getElementById('btn-weather').addEventListener('click', async () => {
    const data = await fetch('/api/weather/today').then(r => r.json());
    out.textContent = JSON.stringify(data, null, 2);
});
```

---

# 14. Zusammenfassung – Alle Kernpunkte in einem Bild

| Thema                  | Bedeutung                                          |
| ---------------------- | -------------------------------------------------- |
| **HTTP**               | Request → Response, Browser spricht mit Server     |
| **`.listen()`**        | Server startet & lauscht auf Port                  |
| **`fs`**               | Dateien lesen & schreiben                          |
| **`path`**             | Dateipfade korrekt zusammensetzen                  |
| **Express**            | Framework für Routing, Middleware, Modularisierung |
| **dotenv**             | Umgebungsvariablen & API-Keys sicher speichern     |
| **Initialisierung**    | `const app = express()`                            |
| **Routen**             | `.get()`, `.post()` – reagieren auf URLs           |
| **Static Files**       | `app.use(express.static("public"))`                |
| **Router-Module**      | Routen in separaten Dateien organisieren           |
| **Statische Route**    | liefert Datei unverändert                          |
| **Dynamische Route**   | generiert Antwort, JSON, Logik                     |
| **JSON bereitstellen** | Objekt oder Liste ausliefern                       |
| **Fetch im Browser**   | Frontend ruft API-Routen auf                       |

---

# 15. Weiterführende Verweise auf Ihre Übungen

Diese Einführung bereitet direkt folgende Inhalte vor:

* **Übung 01–04:** HTTP, statische Inhalte, erste Routen
* **Übung 05–07:** dynamische Inhalte & JSON
* **Übung 08:** externe APIs → fetch + JSON
* **Übung 09:** CORS
* **Übung 10:** Persistenz / LocalStorage
* **Übung 11–12:** async/await, Promises, Fetch API
* **Übung 13:** SPA-Navigation
* **Übung 14:** Router + API-Backend
* **Übung 15:** Manifest + Service Worker + offline
