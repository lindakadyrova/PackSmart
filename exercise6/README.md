# **README – UI Testing für Web Frontends**

Dieses Repository enthält mehrere Anleitungen zur Durchführung von UI-Tests mit unterschiedlichen browserbasierten Testing-Tools.
Jede Anleitung ist in einer eigenen Datei dokumentiert und führt Schritt für Schritt durch Installation, Konfiguration und die Erstellung von automatisierten Tests.

---

# **1. Was ist UI Testing?**

UI Testing (User Interface Testing) prüft, ob die Benutzeroberfläche einer Webanwendung so funktioniert, wie sie soll.
Dabei werden typische Aktionen eines Benutzers simuliert, z. B.:

* Öffnen einer Seite
* Klicken auf Links oder Buttons
* Ausfüllen von Formularen
* Prüfen von Texten, Statusmeldungen und DOM-Elementen

Ziel ist es sicherzustellen, dass die Benutzeroberfläche korrekt reagiert, egal welcher Browser oder welches Endgerät verwendet wird.

---

# **2. Wozu dient UI Testing?**

UI-Tests helfen dabei:

* Fehler frühzeitig zu finden
* Regressionen bei Änderungen zu vermeiden
* kritische Benutzerwege (Login, Formulare, Navigation) zu prüfen
* die Stabilität der Anwendung sicherzustellen
* die Qualität eines Releases zu erhöhen

Im Gegensatz zu Unit- oder Integrationstests liegt der Schwerpunkt beim UI-Testing auf dem realen Endnutzerverhalten.

---

# **3. Manuelles Testen – wie sieht das aus?**

Beim manuellen Testen führt eine Person die Aktionen direkt im Browser aus:

1. Seite öffnen
2. Link anklicken
3. Prüfen, ob die erwartete Seite erscheint
4. Formular ausfüllen
5. Verhalten beobachten
6. Dokumentieren, was funktioniert und was nicht

Manuelle Tests sind wichtig für:

* Erstanalysen
* exploratives Testen
* das Erkennen von Design- oder Usability-Problemen

Sie sind aber:

* zeitaufwendig
* fehleranfällig
* schwer reproduzierbar

Deshalb werden sie durch automatisierte Tests ergänzt.

---

# **4. Warum automatisiertes Testing?**

Automatisiertes UI-Testing sorgt dafür, dass Tests jederzeit reproduzierbar sind und ohne menschlichen Aufwand ausgeführt werden können.

Vorteile:

* Tests laufen automatisch (z. B. vor jedem Commit/Release)
* Ergebnisse sind konsistent und vergleichbar
* große Testmengen lassen sich effizient abdecken
* verhindert unerwünschte Nebenwirkungen („Regressionen“)
* Browser- und Plattformunterschiede lassen sich zuverlässig testen

Kurz: Automatisiertes Testing spart Zeit, reduziert Fehler und erhöht die Qualität der Software.

---

# **5. Welche Testing Tools stehen zur Auswahl?**

In dieser Übung kommen vier moderne UI-Testing-Frameworks zum Einsatz:

| Tool           | Beschreibung                                                | Besonderheiten                                                   |
| -------------- | ----------------------------------------------------------- | ---------------------------------------------------------------- |
| **Playwright** | Moderne Browser-Automatisierung (Chromium, Firefox, WebKit) | schnelle Tests, Testaufzeichnung möglich                         |
| **Cypress**    | beliebt für Frontend-Tests direkt im Browser                | interaktive Oberfläche, Time-Travel, starke Developer Experience |
| **Selenium**   | Klassiker der Browser-Automatisierung                       | funktioniert mit vielen Sprachen und Browsern                    |
| **TestCafe**   | Node-basiertes Framework ohne WebDriver                     | einfacher Einstieg, stabile Tests                                |

Jede Anleitung befindet sich in einer eigenen Markdown-Datei:

* [Playwright Anleitung](./playwright.md)
* [Cypress Anleitung](./cypress.md)
* [Selenium Anleitung](./selenium.md)
* [TestCafe Anleitung](./testcafe.md)

---

# **6. Ihre Aufgabe**

Jede Person arbeitet **ein Testing-Tool vollständig durch**, setzt Tests auf und dokumentiert das Ergebnis.

### **Schritte**

1. **Anleitung öffnen**
   Wählen Sie das Testing-Tool aus, das Ihnen zugeteilt wurde.

2. **Setup durchführen**
   Anleitung befolgen → Installation, Konfiguration, Testumgebung.

3. **Tests erstellen**
   Verwenden Sie die beiden bereitgestellten HTML-Seiten:

    * `/basic/index.html` ↔ `/basic/seite-b.html`
    * `/extended/index.html` ↔ `/extended/seite-b.html`

4. **Mindestens einen funktionierenden Test implementieren**
   Beispiel:

    * Seite laden
    * Link klicken
    * prüfen, ob Navigation geklappt hat
    * optional: Interaktionen (Formular, Buttons, dynamische Inhalte)

5. **Ergebnis dokumentieren**
   Kurze Dokumentation verfassen:

    * Was wurde getestet?
    * Welche Schritte wurden ausgeführt?
    * Welche Erkenntnisse gab es?
    * Welche Herausforderungen traten auf?

6. **Screenshots oder Testausgaben beilegen**
   (je nach Tool automatisch möglich)

---

# **7. Lernziele**

Nach Abschluss dieser Übung sollten Sie:

* verstehen, warum UI-Testing wichtig ist
* manuelles und automatisiertes Testing unterscheiden können
* grundlegende Browser-Automatisierung durchführen können
* ein UI-Testing-Tool eigenständig bedienen
* Tests schreiben, ausführen und analysieren
* typische Probleme beim UI-Testing erkennen und lösen können
