# Selenium

## 1. Ziel der Übung

In dieser Anleitung verwenden Sie **Selenium WebDriver**, um:

* einen Browser (Chrome) automatisiert zu steuern
* einen Seitenwechsel zwischen zwei einfachen HTML-Seiten zu testen
* einfache Interaktionen (Eingabe, Klick, DOM-Änderungen) zu prüfen

Die gleiche Testbasis wie bei Playwright/Cypress wird genutzt.

--- 

## 2. Ausgangssituation: Projektstruktur und Testseiten

Projektverzeichnis, wie bereits verwendet:

```text
frontend-testing-demo/
├─ server.js
└─ public/
   ├─ basic/
   │  ├─ index.html
   │  └─ seite-b.html
   └─ extended/
      ├─ index.html
      └─ seite-b.html
```

Die HTML-Dateien sind bereits vorhanden (Basic und Extended).
Der Server liefert `public` unter `http://localhost:3000` aus.

Falls der Server noch nicht läuft:

```bash
cd frontend-testing-demo
npm run server
# oder
node server.js
```

Danach sollten erreichbar sein:

* `http://localhost:3000/basic/index.html`
* `http://localhost:3000/extended/index.html`

---

## 3. Was ist Selenium WebDriver?

**Selenium WebDriver** ist ein Standard für Browser-Automatisierung:

* steuert echte Browser (z. B. Chrome, Firefox)
* führt Klicks, Eingaben und Navigation wie ein Benutzer aus
* wird von vielen Programmiersprachen unterstützt (Java, JavaScript, Python, …)

In dieser Übung wird die **JavaScript/Node.js-Variante** verwendet, damit sie in dasselbe Projekt passt wie Playwright/Cypress.

---

## 4. Installation und Setup (Node.js + Selenium)

### 4.1 Voraussetzungen

* Node.js installiert
* Google Chrome installiert

### 4.2 NPM-Pakete installieren

Im Projektordner:

```bash
npm install -D selenium-webdriver chromedriver
```

* `selenium-webdriver`: JS-Bindings für Selenium
* `chromedriver`: stellt den passenden ChromeDriver bereit (wird ins `node_modules/.bin` gelegt)

Optionaler Eintrag in `package.json` für Tests:

```json
"scripts": {
  "server": "node server.js",
  "test:selenium:basic": "node selenium/navigation-basic-selenium.js",
  "test:selenium:extended": "node selenium/navigation-extended-selenium.js"
}
```

(Den Ordner `selenium/` legen Sie gleich an.)

---

## 5. Gemeinsame Hilfsfunktion für den Browser

Erstellen Sie im Projekt-Root einen Ordner `selenium` und darin die Datei `driver.js`:

### `selenium/driver.js`

```js
const { Builder } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const path = require('path');

// Pfad zum chromedriver aus dem NPM-Paket
const chromedriver = require('chromedriver');

function buildDriver() {
  const service = new chrome.ServiceBuilder(chromedriver.path);
  const options = new chrome.Options();

  // Headless-Modus aktivieren, falls kein Browserfenster benötigt wird:
  // options.headless(); // auskommentieren, falls sichtbares Fenster gewünscht ist

  return new Builder()
    .forBrowser('chrome')
    .setChromeService(service)
    .setChromeOptions(options)
    .build();
}

module.exports = {
  buildDriver
};
```

Mit dieser Funktion kann in den Tests einfach ein neuer Chrome-Browser gestartet werden.

---

## 6. Erster Test mit Selenium: Navigation (basic)

Ziel:
Von `basic/index.html` zu `basic/seite-b.html` wechseln und wieder zurück – exakt wie bei Playwright/Cypress.

Erstellen Sie:

### `selenium/navigation-basic-selenium.js`

```js
const { By, until } = require('selenium-webdriver');
const assert = require('node:assert');
const { buildDriver } = require('./driver');

async function run() {
  const driver = await buildDriver();
  try {
    const baseUrl = 'http://localhost:3000';

    // 1) Startseite A (basic) aufrufen
    await driver.get(`${baseUrl}/basic/index.html`);

    // 2) Überschrift prüfen
    const headingA = await driver.findElement(By.css('h1'));
    const textA = await headingA.getText();
    assert.strictEqual(textA, 'Testseite A (basic)', 'Überschrift auf Seite A stimmt nicht');

    // 3) Link zu Seite B klicken
    const linkToB = await driver.findElement(By.id('link-to-b'));
    await linkToB.click();

    // 4) Warten, bis URL seite-b.html enthält
    await driver.wait(until.urlContains('seite-b.html'), 5000);

    // 5) Überschrift auf Seite B prüfen
    const headingB = await driver.findElement(By.css('h1'));
    const textB = await headingB.getText();
    assert.strictEqual(textB, 'Testseite B (basic)', 'Überschrift auf Seite B stimmt nicht');

    // 6) Zurück-Link klicken
    const linkToA = await driver.findElement(By.id('link-to-a'));
    await linkToA.click();

    // 7) Warten, bis URL wieder index.html enthält
    await driver.wait(until.urlContains('index.html'), 5000);

    const headingA2 = await driver.findElement(By.css('h1'));
    const textA2 = await headingA2.getText();
    assert.strictEqual(textA2, 'Testseite A (basic)', 'Überschrift auf Seite A nach Rückkehr stimmt nicht');

    console.log('✅ Basic-Navigationstest erfolgreich abgeschlossen.');
  } catch (err) {
    console.error('❌ Test fehlgeschlagen:', err);
  } finally {
    await driver.quit();
  }
}

run();
```

Was passiert hier:

* `driver.get(URL)` lädt eine Seite.
* `findElement(By.css(...))` oder `By.id(...)` greift auf DOM-Elemente zu.
* `click()` simuliert einen Benutzerklick.
* `until.urlContains()` wartet aktiv, bis die Navigation abgeschlossen ist.
* `assert.strictEqual()` prüft erwartete Texte.

---

## 7. Zweiter Test: Interaktion & DOM (extended)

Ziel:

* Formularfeld ausfüllen
* auf „Login (Fake)“ klicken
* Statusmeldung prüfen
* zu Seite B navigieren
* dynamischen Listeneintrag testen

### `selenium/navigation-extended-selenium.js`

```js
const { By, until } = require('selenium-webdriver');
const assert = require('node:assert');
const { buildDriver } = require('./driver');

async function run() {
  const driver = await buildDriver();
  try {
    const baseUrl = 'http://localhost:3000';

    // 1) Extended-Seite A aufrufen
    await driver.get(`${baseUrl}/extended/index.html`);

    // 2) Überschrift prüfen
    const headingA = await driver.findElement(By.css('h1'));
    const textA = await headingA.getText();
    assert.strictEqual(textA, 'Testseite A (extended)', 'Überschrift auf Seite A (extended) stimmt nicht');

    // 3) Login-Feld ausfüllen
    const usernameInput = await driver.findElement(By.id('username'));
    await usernameInput.sendKeys('Testuser');

    // 4) Fake-Login auslösen
    const loginButton = await driver.findElement(By.id('login-button'));
    await loginButton.click();

    // 5) Auf Statusmeldung warten und prüfen
    const statusElement = await driver.findElement(By.id('login-status'));
    await driver.wait(async () => {
      const txt = await statusElement.getText();
      return txt.length > 0;
    }, 5000);
    const statusText = await statusElement.getText();
    assert.strictEqual(statusText, 'Willkommen, Testuser!', 'Login-Status stimmt nicht');

    // 6) Navigation zu Seite B
    const linkToB = await driver.findElement(By.id('link-to-b'));
    await linkToB.click();

    // 7) Prüfen, ob URL seite-b.html enthält
    await driver.wait(until.urlContains('seite-b.html'), 5000);

    const headingB = await driver.findElement(By.css('h1'));
    const textB = await headingB.getText();
    assert.strictEqual(textB, 'Testseite B (extended)', 'Überschrift auf Seite B (extended) stimmt nicht');

    // 8) neuen Todo-Punkt hinzufügen
    const addButton = await driver.findElement(By.id('add-item'));
    await addButton.click();

    // 9) Listeneinträge zählen
    const listItems = await driver.findElements(By.css('#todo-list li'));
    assert.strictEqual(listItems.length, 4, 'Es sollten 4 Listeneinträge vorhanden sein');

    const lastItemText = await listItems[3].getText();
    assert.strictEqual(
      lastItemText,
      'Dynamisch hinzugefügter Testpunkt',
      'Text des letzten Listeneintrags stimmt nicht'
    );

    console.log('✅ Extended-Navigation und Interaktionen erfolgreich getestet.');
  } catch (err) {
    console.error('❌ Test fehlgeschlagen:', err);
  } finally {
    await driver.quit();
  }
}

run();
```

Damit wird gezeigt:

* Eingabe von Text (`sendKeys`)
* Klicken auf Buttons
* Warten auf DOM-Änderungen
* Prüfen von Listenlängen und -inhalten

---

## 8. Tests ausführen

### 8.1 Voraussetzungen

Der Server muss laufen:

```bash
npm run server
# oder
node server.js
```

### 8.2 Selenium-Tests starten

Basic-Test:

```bash
node selenium/navigation-basic-selenium.js
# oder (falls Script in package.json eingetragen)
npm run test:selenium:basic
```

Extended-Test:

```bash
node selenium/navigation-extended-selenium.js
# oder
npm run test:selenium:extended
```

Bei Erfolg sehen Sie Ausgaben wie:

* `✅ Basic-Navigationstest erfolgreich abgeschlossen.`
* `✅ Extended-Navigation und Interaktionen erfolgreich getestet.`

Bei Fehlern wird `❌ Test fehlgeschlagen` mit Fehlerdetails ausgegeben.

---

## 9. Optional: Tests mit sichtbarem Browserfenster

Standardmäßig wurde im Beispiel der Headless-Modus auskommentiert vorbereitet.

In `selenium/driver.js`:

```js
// options.headless(); // auskommentieren, falls sichtbares Fenster gewünscht ist
```

Wenn Sie **sichtbare** Tests möchten, stellen Sie sicher, dass diese Zeile auskommentiert bleibt.
Wenn Sie **headless** testen wollen, entfernen Sie den Kommentar:

```js
options.headless();
```

---

## 10. Optional: Tests mit Selenium IDE aufzeichnen

Selenium selbst bietet keine integrierte Code-Aufzeichnung im Node-Paket, aber es gibt:

* **Selenium IDE** als Browser-Erweiterung (z. B. für Chrome/Firefox).

Mit Selenium IDE können Sie:

1. Eine neue Aufnahme starten
2. `http://localhost:3000/basic/index.html` öffnen
3. Klicks und Navigation ausführen
4. Die Schritte als Skript exportieren (meistens in andere Sprachen, z. B. Java/JUnit)

Für diese Übung bleibt der Fokus auf den Node.js-Skripten; Selenium IDE kann aber als Ergänzung gezeigt werden, um die Idee der Aufzeichnung zu verdeutlichen.

---

## 11. Weiterführende Links

Zum Nachlesen und Vertiefen:

* Offizielle Selenium-Dokumentation
  [https://www.selenium.dev/documentation](https://www.selenium.dev/documentation)

* Selenium WebDriver (JavaScript)
  [https://www.selenium.dev/documentation/webdriver/getting_started/](https://www.selenium.dev/documentation/webdriver/getting_started/)

* JavaScript Bindings – API Referenz
  [https://www.selenium.dev/selenium/docs/api/javascript/](https://www.selenium.dev/selenium/docs/api/javascript/)

* Selenium WebDriver Commands
  [https://www.selenium.dev/documentation/webdriver/elements/](https://www.selenium.dev/documentation/webdriver/elements/)

* ChromeDriver (Infos & Downloads)
  [https://chromedriver.chromium.org](https://chromedriver.chromium.org)


---

## 12. Reflexionsfragen

Notieren Sie die Antworten stichwortartig:

1. Welche Schritte sind nötig, um mit Selenium WebDriver und Node.js einen ersten Test aufzubauen?
2. Wo liegen Unterschiede im Teststil im Vergleich zu Playwright oder Cypress?
3. Wie erkennt der Test, dass eine Navigation abgeschlossen ist (Stichwort: `until.urlContains`)?
4. Welche Vorteile und Nachteile hat es, nur mit Node-Skripten zu arbeiten, statt mit einem integrierten Test-Runner?
5. Welche Arten von Fehlern lassen sich mit den gezeigten Selenium-Tests gut entdecken, welche weniger?
6. Wie könnten diese Selenium-Skripte in einen Build-Prozess oder eine CI-Pipeline eingebunden werden?