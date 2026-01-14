# Testcafe

## 1. Ziel der Übung

Mit **TestCafe** werden automatisierte Browser-Tests erstellt, die

* das Laden der Beispielseiten prüfen,
* einen Seitenwechsel per Link testen,
* einfache Interaktionen und DOM-Änderungen kontrollieren (Extended-Version).

TestCafe läuft direkt über die CLI und steuert echte Browser (z. B. Chrome).

---

## 2. Voraussetzungen & Ausgangssituation

Vorausgesetzt wird das bereits angelegte Projekt:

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

Der Node-Server liefert `public` unter `http://localhost:3000` aus.

Falls der Server noch nicht läuft:

```bash
cd frontend-testing-demo
npm run server
# oder
node server.js
```

Dann sollten erreichbar sein:

* `http://localhost:3000/basic/index.html`
* `http://localhost:3000/extended/index.html`

---

## 3. Kurzüberblick: Was ist TestCafe?

**TestCafe** ist ein Framework für End-to-End-Tests von Webanwendungen:

* steuert Browser (z. B. Chrome, Firefox, Edge)
* benötigt keinen separaten WebDriver
* wird komplett über Node.js und eine CLI bedient

Tests werden in JavaScript/TypeScript geschrieben und über `testcafe` gestartet.

---

## 4. TestCafe installieren und vorbereiten

### 4.1 Installation

Im Projektordner:

```bash
npm install -D testcafe
```

### 4.2 Ordnerstruktur für TestCafe

Empfohlene Struktur:

```text
frontend-testing-demo/
├─ server.js
├─ public/
│  ├─ basic/
│  └─ extended/
└─ testcafe/
   ├─ navigation-basic.testcafe.js
   └─ navigation-extended.testcafe.js
```

Scripts in `package.json` (optional, aber praktisch):

```json
"scripts": {
  "server": "node server.js",
  "test:testcafe:basic": "testcafe chrome testcafe/navigation-basic.testcafe.js",
  "test:testcafe:extended": "testcafe chrome testcafe/navigation-extended.testcafe.js"
}
```

---

## 5. Erster Test mit TestCafe: Navigation (basic)

Ziel:
Von `basic/index.html` zu `basic/seite-b.html` navigieren und wieder zurück.

### 5.1 Testdatei anlegen

Datei: `testcafe/navigation-basic.testcafe.js`

```js
import { Selector } from 'testcafe';

fixture`Navigation (basic)`
    .page`http://localhost:3000/basic/index.html`;

test('wechselt von Seite A zu Seite B und zurück', async t => {
    // 1) Überschrift auf Seite A prüfen
    const headingA = Selector('h1');
    await t
        .expect(headingA.innerText)
        .eql('Testseite A (basic)');

    // 2) Link zu Seite B klicken
    const linkToB = Selector('#link-to-b');
    await t
        .click(linkToB);

    // 3) Prüfen, ob Seite B geladen wird
    const headingB = Selector('h1');
    await t
        .expect(headingB.innerText)
        .eql('Testseite B (basic)')
        .expect(t.eval(() => window.location.href))
        .contains('seite-b.html');

    // 4) Zurück-Link klicken
    const linkToA = Selector('#link-to-a');
    await t
        .click(linkToA);

    // 5) Wieder auf Seite A prüfen
    await t
        .expect(headingA.innerText)
        .eql('Testseite A (basic)')
        .expect(t.eval(() => window.location.href))
        .contains('index.html');
});
```

Wesentliche Punkte:

* `fixture` definiert den Testkontext und die Start-URL (`.page(...)`).
* `test(...)` beschreibt einen konkreten Testfall.
* `Selector(...)` greift auf DOM-Elemente zu.
* `t.expect(...).eql(...)` und `contains(...)` prüfen Texte und URLs.

---

## 6. Zweiter Test: Interaktionen & DOM-Änderungen (extended)

Ziel:

* Formularfeld auf Seite A (extended) ausfüllen
* Fake-Login auslösen
* Statusmeldung prüfen
* zu Seite B navigieren
* dynamischen Listeneintrag testen

### 6.1 Testdatei anlegen

Datei: `testcafe/navigation-extended.testcafe.js`

```js
import { Selector } from 'testcafe';

fixture`Navigation und Interaktionen (extended)`
    .page`http://localhost:3000/extended/index.html`;

test('Login-Hinweis, Navigation zu Seite B und Todo-Erweiterung', async t => {
    // 1) Überschrift auf Seite A prüfen
    const headingA = Selector('h1');
    await t
        .expect(headingA.innerText)
        .eql('Testseite A (extended)');

    // 2) Login-Feld ausfüllen
    const usernameInput = Selector('#username');
    await t
        .typeText(usernameInput, 'Testuser');

    // 3) Fake-Login-Knopf klicken
    const loginButton = Selector('#login-button');
    await t
        .click(loginButton);

    // 4) Statusmeldung prüfen
    const status = Selector('#login-status');
    await t
        .expect(status.innerText)
        .eql('Willkommen, Testuser!');

    // 5) Navigation zu Seite B
    const linkToB = Selector('#link-to-b');
    await t
        .click(linkToB);

    // 6) Prüfen, ob Seite B geladen ist
    const headingB = Selector('h1');
    await t
        .expect(headingB.innerText)
        .eql('Testseite B (extended)')
        .expect(t.eval(() => window.location.href))
        .contains('seite-b.html');

    // 7) Neuen Todo-Punkt hinzufügen
    const addButton = Selector('#add-item');
    await t
        .click(addButton);

    // 8) Anzahl der Listeneinträge prüfen
    const listItems = Selector('#todo-list li');
    await t
        .expect(listItems.count)
        .eql(4);

    // 9) Inhalt des letzten Eintrags prüfen
    const lastItem = listItems.nth(3);
    await t
        .expect(lastItem.innerText)
        .eql('Dynamisch hinzugefügter Testpunkt');
});
```

Hier werden:

* Texteingabe (`typeText`)
* Klicks (`click`)
* dynamische DOM-Änderungen (`listItems.count`, `lastItem.innerText`) getestet.

---

## 7. TestCafe-Tests ausführen

Voraussetzung: Der Server läuft (`npm run server` oder `node server.js`).

### 7.1 Basic-Test starten

Über `npx`:

```bash
npx testcafe chrome testcafe/navigation-basic.testcafe.js
```

oder mit Script aus `package.json`:

```bash
npm run test:testcafe:basic
```

### 7.2 Extended-Test starten

```bash
npx testcafe chrome testcafe/navigation-extended.testcafe.js
# oder
npm run test:testcafe:extended
```

### 7.3 Mehrere Tests auf einmal

```bash
npx testcafe chrome testcafe/*.testcafe.js
```

oder

```bash
npx testcafe chrome testcafe
```

### 7.4 Headless-Modus

Wenn keine Browseroberfläche benötigt wird:

```bash
npx testcafe "chrome:headless" testcafe/navigation-basic.testcafe.js
```

---

## 8. Typische Stärken von TestCafe

* Keine separate WebDriver-Installation notwendig
* Tests in reinem JavaScript/TypeScript
* Einfache CLI-Steuerung
* Automatisches Warten auf DOM-Änderungen
* Einfache Selektoren mit `Selector(...)`

---

## 9. Erweiterungsmöglichkeiten

Mögliche nächste Schritte:

* Fehlerfälle auf Seite A (extended) testen:
  z. B. leerer Benutzername → Meldung „Bitte geben Sie einen Benutzernamen ein.“

* Weitere Assertions: Sichtbarkeit, Attribute, CSS-Klassen

* Screenshots für bestimmte Zustände:

  ```js
  await t.takeScreenshot('extended-seite-b.png');
  ```

* Ausführung in mehreren Browsern:

  ```bash
  npx testcafe chrome,firefox testcafe/navigation-basic.testcafe.js
  ```

* Integration in eine CI-Pipeline (z. B. GitHub Actions, GitLab CI) über `npx testcafe ...`

---

## 10. Weiterführende Dokumentation

Zum Nachlesen und Vertiefen:

* Offizielle Dokumentation
  [https://testcafe.io/documentation](https://testcafe.io/documentation)

* Getting Started Guide
  [https://testcafe.io/documentation/402635/guides/basic-guides/installation](https://testcafe.io/documentation/402635/guides/basic-guides/installation)

* API-Referenz (Selector, TestController)
  [https://testcafe.io/documentation/402639/reference/test-api](https://testcafe.io/documentation/402639/reference/test-api)

* CLI-Referenz
  [https://testcafe.io/documentation/402640/reference/command-line-interface](https://testcafe.io/documentation/402640/reference/command-line-interface)

* TestCafe GitHub (Beispiele & Issues)
  [https://github.com/DevExpress/testcafe](https://github.com/DevExpress/testcafe)


---

## 11. Reflexionsfragen

Antworten können stichwortartig notiert werden:

1. Wie unterscheidet sich der Testaufbau in TestCafe von Playwright oder Cypress (insbesondere `fixture`, `.page`, `test`)?
2. Auf welche Weise wird geprüft, dass ein Seitenwechsel erfolgreich war (URL + Überschrift)?
3. Wie werden Benutzerinteraktionen (Eingaben, Klicks) in TestCafe beschrieben?
4. Welche Vorteile bringt es, nicht manuell zu `setTimeout` oder ähnlichen Wartefunktionen greifen zu müssen?
5. Welche Arten von Frontend-Fehlern können mit diesen Tests gut entdeckt werden, welche weniger?
6. Wie könnte man diese TestCafe-Tests automatisiert bei jedem Commit in einer CI-Umgebung ausführen?
