# 🌐 Introduction to Web Server Development with Node.js & Express

From raw HTTP to routes, JSON APIs, and a small modular project

This guide walks step by step through the **core building blocks** of a Node.js-based web server.

---

## 1. What does a web server actually do?

A web server has one core job:

> Wait for incoming **HTTP requests** and send back **HTTP responses**.

The browser talks to the server using HTTP:

* Browser:
  `GET http://localhost:3000/index.html`
* Server:
  `HTTP/1.1 200 OK` + HTML content

The communication is **request → response**, always initiated by the client (browser).

---

## 2. First step: a minimal HTTP server with Node.js

Node.js has a built-in `http` module.

`server.js`:

```js
import http from 'http';

const PORT = 3000;

const server = http.createServer((req, res) => {
    console.log(`New request: ${req.method} ${req.url}`);

    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello! This is a plain HTTP response.');
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
```

### `.listen()`, port & address

* `.listen(PORT)` starts the server and binds it to that port.
* A **port** is like a “door number” on the machine:

    * 80 = HTTP
    * 443 = HTTPS
    * 3000, 8080 = often used for development
* `http://localhost:3000`

Whenever the browser calls this address, the server’s callback is invoked.

---

## 3. Working with files: `fs` and `path`

Web servers typically need to read files (HTML, CSS, JS, images).

Node’s file system module: **`fs`**

* `fs.readFile()` → read file contents
* `fs.writeFile()` → write file
* etc.

Module **`path`** helps construct correct file paths, independent of OS.

Example:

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

Here:

* `__dirname` emulation for ES modules (so we know where we are),
* `path.join` to build the path to `public/index.html`,
* `fs.readFile` to load the file contents.

---

## 4. Why use Express?

The built-in `http` module is very low-level. For anything beyond tiny demos, you want:

* simple routing (`GET /something`, `POST /api/...`),
* serving static files,
* middlewares (e.g., JSON body parsing, logging),
* separation into route modules,
* easier maintainability.

---

## 5. Installing Express and dotenv

In your project folder:

```bash
npm init -y
npm install express dotenv
```

Now create `server.js`:

```js
import express from 'express';
import dotenv from 'dotenv';

dotenv.config(); // load .env file

const app = express(); // Express app in a variable
const PORT = process.env.PORT || 3000;
```

### Why dotenv?

`.env` file:

```env
PORT=3000
API_KEY=123456
```

You can keep:

* API keys,
* passwords,
* ports

out of your source code and configure them per environment.

---

## 6. Starting the Express server: `.listen()`

```js
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
```

Express internally uses the Node HTTP server, but you rarely need to deal with that directly.

---

## 7. Express routing: `.get()`, `.post()`, etc.

### `.get()`

```js
app.get('/hello', (req, res) => {
    res.send('Hello from Express!');
});
```

* Route path: `/hello`
* HTTP method: `GET`
* Handler gets `(req, res)` and decides what to respond.

URL in browser:

```
http://localhost:3000/hello
```

→ triggers this route.

### `.post()`

```js
app.post('/login', (req, res) => {
    res.json({ message: 'You sent a POST request.' });
});
```

* `POST` is usually sent from:

    * HTML forms or
    * JavaScript (`fetch`, `axios`, etc.)

### How are routes matched?

* Browser open `/hello` → GET
* JavaScript (Frontend) call `fetch("/login", { method: "POST" })` → POST
* 
When a request comes in:

1. Express checks the **HTTP method**: GET / POST / PUT / DELETE / …
2. Express checks the **path**, e.g. `/hello`, `/login`.
3. If both match exactly, it runs that handler.

If no route matches, Express eventually sends `404 Not Found`.

---

## 8. Serving static files: `express.static()`

Very common pattern: Provide a `public/` folder containing:

* `index.html`,
* CSS,
* frontend JavaScript,
* images, etc.

```js
app.use(express.static('public'));
```

Now, any file in `public/` is directly available via HTTP:

* `public/index.html` → `http://localhost:3000/index.html`
* `public/script.js` → `http://localhost:3000/script.js`

This is a **static route**: files are served as they are.

---

## 9. Dynamic routes

Dynamic routes generate the response on the fly – not from a file.

Example:

```js
app.get('/api/info', (req, res) => {
    res.json({
        time: new Date().toISOString(),
        userAgent: req.headers['user-agent']
    });
});
```

* Response depends on the current time and the client’s user agent.
* When you refresh, you get different timestamps.

Static vs dynamic:

* static: same file every time
* dynamic: code runs and generates output

---

## 10. Router in separate modules

To keep code clean and manageable, you don’t want all routes in `server.js`.
Use **Express Router**.

Directory structure:

```
project/
├─ server.js
├─ routes/
│  └─ weatherRouter.js
└─ public/
   └─ ...
```

### `routes/weatherRouter.js`:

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

### `server.js`:

```js
import express from 'express';
import weatherRouter from './routes/weatherRouter.js';

const app = express();

// mount the router under /api/weather
app.use('/api/weather', weatherRouter);
```

### How do paths combine?

When a request comes in:

* `/api/weather/today`:

    1. `app.use('/api/weather', weatherRouter)` → prefix matches.
    2. Inside `weatherRouter`, `.get('/today')` matches the rest.
* `/api/weather/tomorrow`:

    1. prefix `/api/weather` matches,
    2. router’s `/tomorrow` route is used.

So the full path is:
**Base path (`/api/weather`) + router path (`/today`)**

---

## 11. Static vs dynamic routes in practice

**Static routes** (usually files):

* `GET /index.html` → returns always the same HTML file from disk.
* implemented via `express.static('public')` or manual `fs.readFile`.

**Dynamic routes** (usually JSON or generated HTML):

* `GET /api/weather/today` → generated from code/database/API.
* e.g., read data from DB, call an external API, build a JSON response.

**Rule of thumb:**

* Files that don’t change per request → static.
* Logic/data that changes or depends on input → dynamic.

---

## 12. JSON endpoints: serving JSON object vs JSON list

### Single JSON object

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
    const jsonData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    res.json(jsonData); // sends an object
});
```

The client receives:

```json
{
  "name": "Kapfenberg",
  "population": 22000
}
```

### JSON list (array)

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
    const cities = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    res.json(cities); // sends an array
});
```

Take care! for demonstration we are using a synchronous file operation!
The client receives a JSON array.

### Difference in the frontend

* Object:

  ```js
  const response = await fetch('/api/info');
  const info = await response.json();
  console.log(info.name);
  ```

* Array:

  ```js
  const response = await fetch('/api/cities');
  const cities = await response.json();
  cities.forEach(city => console.log(city.name));
  ```

---

## 13. A small complete project that uses all components

### Project structure

```text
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

### `.env`

```env
PORT=3000
```

---

### `server.js`

```js
import express from 'express';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import weatherRouter from './routes/weatherRouter.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// 1) Serve static files from /public
app.use(express.static('public'));

// 2) JSON API: a single object from file
app.get('/api/info', (req, res) => {
    const filePath = path.join(process.cwd(), 'data', 'info.json');
    const json = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    res.json(json);
});

// 3) JSON API: a list (array) from file
app.get('/api/cities', (req, res) => {
    const filePath = path.join(process.cwd(), 'data', 'cities.json');
    const list = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    res.json(list);
});

// 4) External router for weather
app.use('/api/weather', weatherRouter);

// 5) Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
```

---

### `routes/weatherRouter.js`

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
    const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000);
    res.json({
        date: tomorrow.toISOString().slice(0, 10),
        weather: 'cloudy',
        temperature: 20
    });
});

export default router;
```

---

### `data/info.json`

```json
{
  "name": "Kapfenberg",
  "population": 22000,
  "region": "Styria"
}
```

### `data/cities.json`

```json
[
  { "name": "Kapfenberg", "temp": 21 },
  { "name": "Bruck an der Mur", "temp": 19 },
  { "name": "Graz", "temp": 23 }
]
```

---

### `public/index.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Node.js Basics Demo</title>
</head>
<body>
    <h1>Node.js Server – Overview</h1>

    <button id="btn-info">Load info.json</button>
    <button id="btn-cities">Load cities.json</button>
    <button id="btn-weather">Load weather today</button>

    <pre id="output"></pre>

    <script src="script.js"></script>
</body>
</html>
```

---

### `public/script.js`

```js
const output = document.getElementById('output');

document.getElementById('btn-info').addEventListener('click', async () => {
    const data = await fetch('/api/info').then(r => r.json());
    output.textContent = JSON.stringify(data, null, 2);
});

document.getElementById('btn-cities').addEventListener('click', async () => {
    const data = await fetch('/api/cities').then(r => r.json());
    output.textContent = JSON.stringify(data, null, 2);
});

document.getElementById('btn-weather').addEventListener('click', async () => {
    const data = await fetch('/api/weather/today').then(r => r.json());
    output.textContent = JSON.stringify(data, null, 2);
});
```

What this demo shows:

* Basic Express server,
* `.listen()` and port configuration via `.env`,
* `express.static` to serve HTML/JS,
* JSON endpoints for:

    * a single object (`/api/info`),
    * a list/array (`/api/cities`),
    * a separate router with weather routes (`/api/weather/...`),
* and a simple frontend that uses **Fetch API** to load and display the JSON.

---

## 14. Summary – all key concepts in one glance

| Concept                     | Meaning / Use                                               |
| --------------------------- | ----------------------------------------------------------- |
| **HTTP**                    | Basic protocol: request → response                          |
| **`.listen()`**             | Start server and bind to port                               |
| **`fs`**                    | File I/O (read/write files)                                 |
| **`path`**                  | Safely build file paths                                     |
| **Express**                 | Web framework for routing, middleware, structure            |
| **dotenv**                  | Load environment variables from `.env`                      |
| **`const app = express()`** | Initialize the Express application                          |
| **`.get()`, `.post()`**     | Define route handlers for HTTP methods                      |
| **`.static()`**             | Serve static files from a directory                         |
| **Routers**                 | Group routes in separate modules and mount with `app.use()` |
| **Static routes**           | Always serve the same file content                          |
| **Dynamic routes**          | Generate responses dynamically (JSON, templates, logic)     |
| **JSON object vs array**    | Single resource vs list of resources                        |
| **Fetch in browser**        | JavaScript on the client calling backend APIs               |

---

## 15. How this ties into your exercise sequence

This guide prepares and supports:


* **Exercise 01–04:** HTTP, static content Inhalte, first routes
* **Exercise 05–07:** dynamic content & JSON
* **Exercise 08:** APIs → fetch + JSON
* **Exercise 09:** CORS
* **Exercise 10:** persistence / LocalStorage
* **Exercise 11–12:** async/await, Promises, Fetch API
* **Exercise 13:** SPA-Navigation
* **Exercise 14:** Router + API-Backend
* **Exercise 15:** Manifest + Service Worker + offline
