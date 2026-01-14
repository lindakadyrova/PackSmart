# Playwright

Diese Anleitung ist so aufgebaut, dass Sie sie Schritt für Schritt durchgehen und direkt im eigenen Projekt ausprobieren können.

## 1. Ziel der Übung

In dieser Anleitung erstellen und führen Sie mit **Playwright** automatisierte Browser-Tests durch.
Getestet wird:

* der Seitenwechsel zwischen zwei einfachen HTML-Seiten
* einfache Interaktionen (Eingabe, Klick, DOM-Änderungen)

Die Tests laufen in einem echten Browser (Chromium, Firefox oder WebKit).

---

## 2. Ausgangssituation: Beispielseiten

Legen Sie ein Projektverzeichnis an, z. B.:

```text
frontend-testing-demo/
└─ public/
   ├─ basic/
   └─ extended/
```

### 2.1 Basic-Seiten

`public/basic/index.html`:

```html
<!DOCTYPE html>
<html lang="de">
<head>
    <meta charset="UTF-8">
    <title>Testseite A (basic)</title>
</head>
<body>
    <h1>Testseite A (basic)</h1>
    <p>Dies ist die erste einfache Testseite.</p>

    <a href="seite-b.html" id="link-to-b">Weiter zu Seite B</a>
</body>
</html>
```

`public/basic/seite-b.html`:

```html
<!DOCTYPE html>
<html lang="de">
<head>
    <meta charset="UTF-8">
    <title>Testseite B (basic)</title>
</head>
<body>
    <h1>Testseite B (basic)</h1>
    <p>Dies ist die zweite einfache Testseite.</p>

    <a href="index.html" id="link-to-a">Zurück zu Seite A</a>
</body>
</html>
```

### 2.2 Extended-Seiten

`public/extended/index.html`:

```html
<!DOCTYPE html>
<html lang="de">
<head>
    <meta charset="UTF-8">
    <title>Testseite A (extended)</title>
</head>
<body>
    <header>
        <h1>Testseite A (extended)</h1>
    </header>

    <main>
        <section>
            <p>Dies ist die Startseite für erweiterte UI-Tests.</p>

            <form id="login-form">
                <label for="username">Benutzername:</label>
                <input type="text" id="username" name="username" placeholder="Max Mustermann">

                <label for="remember">
                    <input type="checkbox" id="remember" name="remember">
                    Eingeloggt bleiben
                </label>

                <button type="button" id="login-button">Login (Fake)</button>
            </form>

            <p id="login-status" aria-live="polite"></p>

            <hr>

            <a href="seite-b.html" id="link-to-b">Weiter zu Seite B</a>
        </section>
    </main>

    <footer>
        <small>Demo für Frontend-Tests</small>
    </footer>

    <script>
        const loginButton = document.getElementById('login-button');
        const usernameInput = document.getElementById('username');
        const status = document.getElementById('login-status');

        loginButton.addEventListener('click', () => {
            const name = usernameInput.value.trim();
            if (name.length === 0) {
                status.textContent = 'Bitte geben Sie einen Benutzernamen ein.';
            } else {
                status.textContent = 'Willkommen, ' + name + '!';
            }
        });
    </script>
</body>
</html>
```

`public/extended/seite-b.html`:

```html
<!DOCTYPE html>
<html lang="de">
<head>
    <meta charset="UTF-8">
    <title>Testseite B (extended)</title>
</head>
<body>
    <header>
        <h1>Testseite B (extended)</h1>
    </header>

    <main>
        <section>
            <p>Sie sind auf Seite B angekommen.</p>

            <ul id="todo-list">
                <li>Test-Setup überprüfen</li>
                <li>Link von Seite A klicken</li>
                <li>Navigation zu Seite B verifizieren</li>
            </ul>

            <button id="add-item">Neuen Punkt hinzufügen</button>
        </section>

        <section>
            <a href="index.html" id="link-to-a">Zurück zu Seite A</a>
        </section>
    </main>

    <footer>
        <small>Demo für erweiterte Frontend-Tests</small>
    </footer>

    <script>
        const addButton = document.getElementById('add-item');
        const list = document.getElementById('todo-list');

        addButton.addEventListener('click', () => {
            const li = document.createElement('li');
            li.textContent = 'Dynamisch hinzugefügter Testpunkt';
            list.appendChild(li);
        });
    </script>
</body>
</html>
```

---

## 3. Lokalen Webserver starten

Damit Playwright die Seiten wie ein echter Browser aufrufen kann, benötigen Sie einen lokalen Webserver.

### 3.1 Node-basierter Server

Installieren Sie im Projektordner:

```bash
cd frontend-testing-demo
npm init -y
npm install express
```

Erstellen Sie `server.js` im Projekt-Root:

```js
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'basic', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server läuft auf http://localhost:${PORT}`);
    console.log(`Basic-Seite:    http://localhost:${PORT}/basic/index.html`);
    console.log(`Extended-Seite: http://localhost:${PORT}/extended/index.html`);
});
```

Server starten:

```bash
npm run server
```

(oder, falls noch kein Script definiert ist)

```bash
node server.js
```

Prüfen im Browser:

* `http://localhost:3000/basic/index.html`
* `http://localhost:3000/extended/index.html`

---

## 4. Was ist Playwright?

Playwright ist ein Testframework von Microsoft, das:

* echte Browser steuert (Chromium, Firefox, WebKit)
* Klicks, Eingaben und Navigation automatisiert
* Tests in JavaScript/TypeScript (Node.js) ausführt

Es eignet sich für:

* End-to-End-Tests von Webanwendungen
* UI-Tests von Single-Page-Apps und klassischen Seiten
* Cross-Browser-Tests

---

## 5. Playwright installieren und konfigurieren

### 5.1 Installation

Im Projektordner:

```bash
npm install -D @playwright/test
npx playwright install
```

Dadurch werden:

* der Test Runner `@playwright/test`
* die benötigten Browser heruntergeladen.

### 5.2 Scripts in `package.json`

In `package.json` (Auszug):

```json
{
  "name": "frontend-testing-demo",
  "version": "1.0.0",
  "scripts": {
    "server": "node server.js",
    "test:e2e": "playwright test",
    "test:e2e:headed": "playwright test --headed"
  },
  "devDependencies": {
    "@playwright/test": "^1.0.0"
  }
}
```

### 5.3 Konfigurationsdatei

Erstellen Sie `playwright.config.js` im Projekt-Root:

```js
// playwright.config.js
// @ts-check
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30 * 1000,
  use: {
    baseURL: 'http://localhost:3000',
    headless: true
  },
  reporter: 'list',
});
```

Wichtig:
`baseURL` zeigt auf den lokalen Server.

---

## 6. Erster Test: Navigation auf den Basic-Seiten

Erstellen Sie den Ordner `tests` und darin `navigation-basic.spec.js`:

```js
// tests/navigation-basic.spec.js
const { test, expect } = require('@playwright/test');

test.describe('Navigation zwischen einfachen HTML-Seiten (basic)', () => {

  test('von Seite A zu Seite B und zurück', async ({ page }) => {
    // 1) Startseite A aufrufen
    await page.goto('/basic/index.html');

    // 2) Überschrift prüfen
    await expect(page.getByRole('heading', { level: 1 }))
      .toHaveText('Testseite A (basic)');

    // 3) Link zu Seite B klicken
    await page.click('#link-to-b');

    // 4) Prüfen, ob Seite B geladen ist
    await expect(page).toHaveURL(/.*seite-b\.html/);
    await expect(page.getByRole('heading', { level: 1 }))
      .toHaveText('Testseite B (basic)');

    // 5) Zurück-Link klicken
    await page.click('#link-to-a');

    // 6) Prüfen, ob wieder Seite A geladen ist
    await expect(page).toHaveURL(/.*index\.html/);
    await expect(page.getByRole('heading', { level: 1 }))
      .toHaveText('Testseite A (basic)');
  });

});
```

Damit wird getestet:

* ob der Link auf Seite A funktioniert
* ob nach dem Klick wirklich Seite B geladen wird
* ob der Zurück-Link wieder zu Seite A führt

---

## 7. Zweiter Test: Interaktion auf den Extended-Seiten

Erstellen Sie `tests/navigation-extended.spec.js`:

```js
// tests/navigation-extended.spec.js
const { test, expect } = require('@playwright/test');

test.describe('Navigation und Basis-Interaktionen (extended)', () => {

  test('Login-Hinweis und Navigation zu Seite B', async ({ page }) => {
    // 1) Extended Seite A öffnen
    await page.goto('/extended/index.html');

    // 2) H1 prüfen
    await expect(page.getByRole('heading', { level: 1 }))
      .toHaveText('Testseite A (extended)');

    // 3) Login-Feld ausfüllen und Fake-Login auslösen
    await page.fill('#username', 'Testuser');
    await page.click('#login-button');

    // 4) Login-Status prüfen
    await expect(page.locator('#login-status'))
      .toHaveText('Willkommen, Testuser!');

    // 5) Zur Seite B navigieren
    await page.click('#link-to-b');

    // 6) Prüfen, ob Seite B geladen ist
    await expect(page).toHaveURL(/extended\/seite-b\.html/);
    await expect(page.getByRole('heading', { level: 1 }))
      .toHaveText('Testseite B (extended)');

    // 7) Einen neuen Todo-Punkt hinzufügen
    await page.click('#add-item');

    // 8) Prüfen, ob der neue Eintrag im DOM steht
    const items = page.locator('#todo-list li');
    await expect(items).toHaveCount(4);
    await expect(items.nth(3)).toHaveText('Dynamisch hinzugefügter Testpunkt');
  });

});
```

Hier wird zusätzlich geprüft:

* ob ein Textfeld korrekt befüllt wird
* ob nach Klick eine Statusmeldung erscheint
* ob dynamisch ein neues Listenelement erstellt wird

---

## 8. Tests ausführen

Stellen Sie sicher, dass der Server läuft:

```bash
npm run server
```

In einem zweiten Terminal:

### 8.1 Alle Tests im Headless-Modus

```bash
npx playwright test
# oder
npm run test:e2e
```

### 8.2 Mit sichtbarem Browserfenster (headed)

```bash
npx playwright test --headed
# oder
npm run test:e2e:headed
```

### 8.3 Einzelne Testdatei ausführen

```bash
npx playwright test tests/navigation-basic.spec.js
```

### 8.4 Debug-Modus

```bash
npx playwright test tests/navigation-basic.spec.js --headed --debug
```

Der Debug-Modus zeigt einen Inspector, in dem Sie Schritt für Schritt sehen, was passiert.

---

## 9. Tests mit Playwright aufzeichnen (Codegen)

Playwright kann Testschritte aufzeichnen und in Code umwandeln.
Voraussetzung: Der Server läuft.

```bash
npm run server
```

### 9.1 Codegen für die Basic-Seite starten

```bash
npx playwright codegen http://localhost:3000/basic/index.html
```

Es öffnen sich:

* ein Browserfenster mit Ihrer Seite
* ein Playwright-Fenster mit generiertem Code

Führen Sie im Browser aus:

1. Klick auf „Weiter zu Seite B“
2. Klick auf „Zurück zu Seite A“

Im Codegen-Fenster wird dazu JavaScript-Code erzeugt, z. B. mit `page.goto()`, `page.click()` und Assertions.
Diesen Code können Sie:

* in eine Datei im Ordner `tests` kopieren
* in einen `test(...)`-Block einbetten
* benennen, aufräumen und anpassen

### 9.2 Codegen für die Extended-Seite

```bash
npx playwright codegen http://localhost:3000/extended/index.html
```

Sie können z. B.:

* einen Benutzernamen eintragen
* auf „Login (Fake)“ klicken
* auf „Weiter zu Seite B“ navigieren

Auch hier wird der zugehörige Testcode generiert.

---

## 10. Erweiterungsmöglichkeiten

Mögliche nächste Schritte:

* Tests für Fehlerfälle (leerer Benutzername → Fehlermeldung)

* Nutzung von semantischen Selektoren (`getByRole`, `getByText`) statt IDs

* Screenshots erstellen, z. B.:

  ```js
  await page.screenshot({ path: 'screenshots/seite-b.png' });
  ```

* Tests in mehreren Browsern (Chromium, Firefox, WebKit) über `projects` in `playwright.config.js`

* Integration in eine CI-Pipeline (z. B. GitHub Actions, GitLab CI)

---

## 11. Weiterführende Dokumentation

Zum Nachlesen und Vertiefen:

* Offizielle Dokumentation
  [https://playwright.dev/docs/intro](https://playwright.dev/docs/intro)

* Playwright Test Runner
  [https://playwright.dev/docs/test-intro](https://playwright.dev/docs/test-intro)

* Locators & Selektoren
  [https://playwright.dev/docs/locators](https://playwright.dev/docs/locators)

* Assertions
  [https://playwright.dev/docs/test-assertions](https://playwright.dev/docs/test-assertions)

* Codegen (Testaufzeichnung)
  [https://playwright.dev/docs/codegen](https://playwright.dev/docs/codegen)

* API-Referenz
  [https://playwright.dev/docs/api/class-playwright](https://playwright.dev/docs/api/class-playwright)

---

## 12. Reflexionsfragen

Notieren Sie Ihre Antworten stichwortartig:

1. Welche einzelnen Schritte sind nötig, um von einem leeren Projekt bis zum ersten laufenden Playwright-Test zu kommen?
2. Wie wird im Test überprüft, dass ein Seitenwechsel wirklich stattgefunden hat?
3. Warum ist es sinnvoll, die Navigation per Link-Klick zu testen und nicht nur die Ziel-URL direkt aufzurufen?
4. Worin unterscheidet sich der Test der Basic-Seiten von dem der Extended-Seiten in Bezug auf Komplexität und Interaktionen?
5. Welche Arten von Fehlern können mit diesen UI-Tests gut gefunden werden, welche eher nicht?
6. Wie kann die Testaufzeichnung (Codegen) helfen – und warum sollte man generierten Code trotzdem nachbearbeiten?

