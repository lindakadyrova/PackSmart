# **Cypress – Anleitung für End-to-End-Tests im Browser**

Diese Anleitung zeigt, wie Sie Cypress installieren, konfigurieren und verwenden, um Browser-Tests für einfache Web-Frontends automatisiert durchzuführen.

---

# **1. Ziel der Übung**

Sie erstellen End-to-End-Tests, die:

* das Laden von Webseiten überprüfen,
* einen Seitenwechsel per Link testen,
* Interaktionen und DOM-Änderungen prüfen (Extended-Version).

Cypress führt Tests **direkt im Browser** aus und zeigt alle Aktionen visuell an, was für das Verständnis ideal ist.

---

# **2. Voraussetzungen**

* Node.js installiert
* Das bereits angelegte Projekt mit den Beispielseiten:

```text
frontend-testing-demo/
└─ public/
   ├─ basic/
   └─ extended/
```

Der Server läuft wie zuvor beschrieben unter:

```
http://localhost:3000/basic/index.html
http://localhost:3000/extended/index.html
```

Falls der Server noch nicht läuft:

```bash
npm run server
```

---

# **3. Installation von Cypress**

Im Projektordner:

```bash
npm install -D cypress
```

Optionaler Eintrag in der `package.json`:

```json
"scripts": {
  "server": "node server.js",
  "cypress:open": "cypress open",
  "cypress:run": "cypress run"
}
```

---

# **4. Cypress starten**

Starten Sie die interaktive Oberfläche:

```bash
npx cypress open
# oder
npm run cypress:open
```

Cypress erstellt automatisch folgende Struktur:

```text
cypress/
  e2e/
  fixtures/
  support/
```

Wichtig: Alle Tests kommen in den Ordner:

```
cypress/e2e/
```

---

# **5. Erste Konfiguration für Ihre Testseiten**

Erstellen Sie im Projekt-Root eine Konfigurationsdatei:

## **cypress.config.js**

```js
const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:3000',
    viewportWidth: 1280,
    viewportHeight: 800
  }
});
```

Damit können Sie später einfach `cy.visit("/basic/index.html")` schreiben.

---

# **6. Erster Test mit Cypress: Navigation (basic)**

Erstellen Sie im Ordner `cypress/e2e/` die Datei:

## **navigation-basic.cy.js**

```js
describe('Navigation (basic)', () => {

  it('wechselt von Seite A zu Seite B und zurück', () => {
    // 1) Seite A aufrufen
    cy.visit('/basic/index.html');

    // 2) Überschrift prüfen
    cy.get('h1').should('contain.text', 'Testseite A (basic)');

    // 3) Klick auf Link zur Seite B
    cy.get('#link-to-b').click();

    // 4) Prüfen, ob Seite B geladen wurde
    cy.url().should('include', 'seite-b.html');
    cy.get('h1').should('contain.text', 'Testseite B (basic)');

    // 5) Zurück-Link klicken
    cy.get('#link-to-a').click();

    // 6) Wieder auf Seite A
    cy.url().should('include', 'index.html');
    cy.get('h1').should('contain.text', 'Testseite A (basic)');
  });

});
```

Cypress führt jede Aktion Schritt für Schritt aus und zeigt die DOM-Änderungen live an.

---

# **7. Zweiter Test: Interaktion & DOM-Prüfungen (extended)**

Erstellen Sie im Ordner `cypress/e2e/`:

## **navigation-extended.cy.js**

```js
describe('Navigation und Interaktionen (extended)', () => {

  it('führt ein Login aus, navigiert zu Seite B und fügt einen Todo-Punkt hinzu', () => {
    // 1) Extended-Seite A öffnen
    cy.visit('/extended/index.html');

    // 2) Überschrift prüfen
    cy.get('h1').should('contain.text', 'Testseite A (extended)');

    // 3) Login-Feld ausfüllen
    cy.get('#username').type('Testuser');

    // 4) Fake-Login
    cy.get('#login-button').click();

    // 5) Status prüfen
    cy.get('#login-status').should('contain.text', 'Willkommen, Testuser!');

    // 6) Navigation zu Seite B
    cy.get('#link-to-b').click();

    // 7) Seite B prüfen
    cy.url().should('include', 'seite-b.html');
    cy.get('h1').should('contain.text', 'Testseite B (extended)');

    // 8) neuen Todo-Punkt hinzufügen
    cy.get('#add-item').click();

    // 9) neuer Listeneintrag existiert
    cy.get('#todo-list li').should('have.length', 4);
    cy.get('#todo-list li').last().should('contain.text', 'Dynamisch hinzugefügter Testpunkt');
  });

});
```

---

# **8. Cypress im „headed mode“ oder „run mode“ benutzen**

### Interaktive Oberfläche:

```bash
npx cypress open
```

### Tests automatisch durchlaufen:

```bash
npx cypress run
```

### Nur eine einzelne Datei ausführen:

```bash
npx cypress run --spec cypress/e2e/navigation-basic.cy.js
```

---

# **9. Typische Stärken von Cypress**

* sehr klare, flüssige Testsyntax
* ausgezeichnete visuelle Darstellung aller Schritte
* Zeitreise-Funktion („time travel“) zum Nachvollziehen
* automatisches Warten auf DOM-Änderungen
* Testvideos und Screenshots möglich

---

# **10. Erweiterungsmöglichkeiten**

Empfohlene nächste Schritte:

* Validierung von Fehlermeldungen

* Testen von Formularfehlern

* Erweiterte Selektoren (`cy.contains`, `cy.findByRole` über Testing Library Plugin)

* Screenshots erstellen:

  ```js
  cy.screenshot();
  ```

* Videos aktivieren über `cypress.config.js`

---

# **11. Weiterführende Ressourcen**

Zum Nachlesen und Vertiefen:

* Offizielle Dokumentation
  [https://docs.cypress.io](https://docs.cypress.io)

* Getting Started
  [https://docs.cypress.io/guides/getting-started](https://docs.cypress.io/guides/getting-started)

* End-to-End Testing Guide
  [https://docs.cypress.io/guides/end-to-end-testing/intro](https://docs.cypress.io/guides/end-to-end-testing/intro)

* API-Referenz
  [https://docs.cypress.io/api/table-of-contents](https://docs.cypress.io/api/table-of-contents)

* Best Practices
  [https://docs.cypress.io/guides/references/best-practices](https://docs.cypress.io/guides/references/best-practices)

* Plugins / Ecosystem
  [https://docs.cypress.io/plugins](https://docs.cypress.io/plugins)


---

# **12. Reflexionsfragen**

Diese Fragen helfen, die Arbeit mit Cypress bewusst einzuordnen:

1. Wie wird ein Seitenwechsel in Cypress getestet?
2. Wofür eignet sich Cypress besonders gut, und wo liegen Grenzen?
3. Welche Vorteile hat die interaktive Oberfläche gegenüber reinen Headless-Läufen?
4. Wie unterscheidet sich das Testen der Basic- und der Extended-Seiten?
5. Warum ist es wichtig, nicht nur URLs, sondern auch DOM-Elemente zu prüfen?
6. Welche Strategie könnte genutzt werden, um Cypress-Tests in eine CI-Pipeline zu integrieren?
