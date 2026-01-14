# **Übungsanleitung – UI Testing mit einem zugewiesenen Testframework**

In dieser Übung bearbeiten Sie selbstständig ein Ihnen zugewiesenes UI-Testing-Framework. Ziel ist es, die Grundlagen automatisierter Browser-Tests praktisch anzuwenden, eigene Testfälle zu entwickeln und die Ergebnisse nachvollziehbar zu dokumentieren.

---

## **1. Aufgabenstellung**

Bearbeiten Sie das Ihnen zugewiesenen Testing-Frameworks (Playwright und z. B. Cypress, Selenium oder TestCafe).
Die **Zuteilung der Frameworks** finden Sie auf der eLearning-Plattform.

Die Aufgabe besteht aus drei Teilen:

### **a) Eigenständiges Erarbeiten des Frameworks**

* Lesen Sie die bereitgestellte Anleitung zu Ihrem Tool (z. B. `playwright.md` bzw. `cypress.md` etc.).
* Installieren Sie das Framework eigenständig.
* Richten Sie die Testumgebung ein.
* Machen Sie sich mit den grundlegenden Befehlen vertraut (Seite laden, Elemente finden, Aktionen ausführen, Assertions).

### **b) Durchführung eigener automatisierter UI-Tests**

Erstellen oder nutzen Sie ein eigenes kleines Beispielprojekt, bestehend aus mehreren HTML-Seiten, DOM-Elementen und Interaktionsmöglichkeiten.
Schreiben Sie anschließend automatisierte Tests, die typische Benutzeraktionen nachbilden.

Ihr Beispiel sollte **mindestens** folgende Elemente enthalten:

* **HTML-Elemente**
  z. B. Buttons, Textfelder, Listen, Überschriften, Links

* **Mehrere miteinander verlinkte Seiten**
  Navigation muss testbar sein

* **Ein Formular**
  mindestens ein Eingabefeld + ein Button + eine sichtbare Ausgabe oder Rückmeldung

* **localStorage-Nutzung**
  z. B. Speichern eines Formularwertes oder Status, der beim nächsten Seitenaufruf wieder angezeigt wird

* **Dokumentation**
  kurze Beschreibung, was Ihr Mini-Projekt macht und welche Testfälle Sie umgesetzt haben

* **Testfälle**
  definieren Sie selbstständig sinnvolle Testfälle, z. B.:

    * Formularabsendung
    * Navigation zwischen Seiten
    * Lesen/Schreiben von Werten im localStorage
    * DOM-Änderungen nach Aktionen
    * Fehlerfälle (z. B. leere Eingaben)

### **c) Präsentation**

* **Am 15.12.** wird **pro Testing-Framework eine Person per Zufallsprinzip** ausgewählt.
* Diese Person präsentiert die eigenen Tests und das Beispielprojekt
* **Dauer:** max. **5 Minuten**
* Inhalt der Präsentation:

    * Funktionsweise des eigenen Beispiels
    * Ablauf der Tests
    * wichtigste Erkenntnisse und Learnings

---

## **2. Hinweise zur Umsetzung**

* Nutzen Sie Ihren eigenen Editor und Browser.
* Alle Tests sollen **vollautomatisch** ausführbar sein.
* Dokumentieren Sie kurze Hinweise zur Installation und Ausführung (für spätere Präsentation).
* Achten Sie darauf, dass die Tests zuverlässig laufen und nicht von zufälligen Faktoren abhängig sind.
* Verwenden Sie sinnvolle Assertions, die klar prüfen, ob der erwartete Zustand eingetreten ist.

---

## **3. Beispiele möglicher Testideen**

* Beim Klick auf einen Button wird ein Text angezeigt oder ein Element sichtbar/unsichtbar
* Speicherung eines Namens im localStorage und Anzeige bei erneutem Aufruf
* Navigation zwischen drei Seiten und Prüfung der URL / Überschrift
* Formularvalidierung:

    * leeres Feld → Fehlermeldung
    * ausgefülltes Feld → positiver Status
* dynamische Liste, die per Button erweitert wird
* Anzeige eines Status (z. B. „angemeldet“) abhängig vom gespeicherten localStorage-Wert

---

## **4. Ergebnisabgabe**

Sie versionen folgende Inhalte in Ihrem eigenen Repository:

* Ihre Testdateien
* Ihr Mini-Beispielprojekt (HTML, CSS, JS)
* eine kurze Dokumentation (1–2 Seiten oder Markdown-Datei)

    * Beschreibung des Beispiels
    * Beschreibung der Testfälle
    * kurze Anleitung zum Ausführen der Tests
    * Hinweis auf Besonderheiten, Herausforderungen oder Erkenntnisse

---

## **5. Ziel der Übung**

Nach Abschluss der Aufgabe sollten Sie:

* ein UI-Testing-Framework selbst einrichten und einsetzen können
* typische User-Flows automatisiert testen
* DOM-Änderungen erkennen und validieren
* localStorage-Werte lesen und prüfen
* eigene Testfälle strukturiert definieren
* Unterschiede der verschiedenen Testing-Tools einschätzen können
