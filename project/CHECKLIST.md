# Checkliste WS25

## allgemeine Hinweise zur Checkliste
Diese Checkliste dient als Grundlage für die finale Beurteilung des Projekts und wird herangezogen, um den Erfolg und die Qualität der Umsetzung zu bewerten.
Beachten Sie, dass die maximal erreichbaren Punkte nur dann vergeben werden, wenn die Inhalte der Übungen **maßgeblich auf ein eigenes Thema erweitert oder adaptiert**  werden. 
Ohne eine solche Anpassung müssen Sie mit einer Punktereduktion von bis zu 20% rechnen, da die eigenständige Anwendung der Übungsinhalte in die Bewertung einfließt.

Bitte beachten Sie, dass die Checkliste eine **dynamische Grundlage** ist, die im Laufe des Semesters angepasst oder erweitert werden kann. 
Zudem sind die Punkte der Checkliste **nicht gleichgewichtend**; einige Aspekte könnten schwerwiegender sein als andere, abhängig von den Anforderungen des jeweiligen Projekts.

Wenn bestimmte Punkte der Checkliste in Ihrem Projekt nicht umgesetzt werden, ist es erforderlich, dass Sie **begründet anführen, warum** diese für Ihr Beispiel nicht relevant sind.
Dies dient der Vollständigkeit und wird in der Dokumentation sowie der Bewertung berücksichtigt.

> **Wichtig:**
>
> * Nicht alle Punkte müssen umgesetzt werden.
> * Relevanz, Begründung und dokumentierte Entscheidungen sind Teil der Beurteilung.
> * Optional markierte Punkte können, müssen aber nicht integriert werden.
> * Ziel ist eine **funktionale, nachvollziehbare und erklärbare Mini Web App**, das im TechDemo-Abgabegespräch vorgestellt wird.

## Checkliste für die fortlaufende Übung in Web Application Development

**Ziel:** Ein kleines, aber „echtes“ Web-Mini-Projekt, das Frontend-Schwerpunkt hat, Daten abruft/verarbeitet und am Semesterende sauber dokumentiert präsentiert wird.
**Bewertung:** 100 % (Kernbereiche unten). Optionale Boni siehe Ende.


## 5 % Projekt-Setup

* [X] **Repo anlegen (git-iit):** Blank Project, **Name = nachname**.
* [X] **Ordnerstruktur:** `/project` (Mini-Projekt), `/exercise1…/exerciseX` (Einheiten).
* [X] **Checkliste** in `/project` übernehmen und versionieren.
* [ ] **README (root)** mit Projektüberblick, Ordnerstruktur, Tech-Stack, Startanleitung.
* [ ] **README (project)** mit Zielen, Features, „How to run“, „How to test“.
* [ ] **Git-Grundregeln:** sinnvolle Commit-Messages, kleine Commits, Feature-Branches, Pull-/Merge-Requests.

**Beispiel-Repo-Struktur**

```
/project
  /src
  /public
  /tests
  README.md
/exercise1 … /exerciseX
README.md (global)
```

## 5 % Allgemeine Planung

* [X] **Idee & Ziel** (1–3 Sätze): Worum geht’s, was kann die App?
* [X] **Zielgruppe & Use-Cases** (kurz): Wer nutzt das, in welchen Situationen?
* [X] **Technologien & Tools** (Begründung): z. B. „Vanilla JS + TS optional, Playwright für UI-Tests“.
* [X] **Zeitplan & Meilensteine** (Mini-Roadmap).
* [X] **Issue-Liste** im Repo (Backlog), mind. 5 Issues mit Labels/Schätzungen.

**Beispiel-Ideen:** To-do-App mit Local Storage, Rezept-Finder mit externer API, Micro-Budget-Tracker.



## 5 % HTML (Semantik & Struktur)

* [X] **Grundgerüst**: `<!doctype html>`, `html`, `head`, `meta`, `body`.
* [X] **Semantische Elemente**: `header`, `nav`, `main`, `section`, `article`, `footer`.
* [X] **Texte & Listen**: `h1…h6`, `p`, `a`, `ul/ol`.
* [ ] **Medien** (falls relevant): `img` mit `alt`, `video/audio` mit Fallback.
* [ ] **Tabellen** nur für echte Tabellendaten.

**Beispiel:** Startseite mit klarer Überschrift, kurzer Einleitung und semantischer Abschnittsstruktur.



## 5 % CSS (Layout & Responsiveness)

* [X] **Basis-Selektoren** (Tag/Klasse/ID), Variablen (Custom Properties).
* [X] **Box-Modell** (Margin, Padding, Border).
* [X] **Layout** mit Flexbox **oder** Grid.
* [X] **Responsive** via Media Queries; mobile-first.
* [X] **Sanfte Interaktionen** (Transitions).
* [ ] **Optionale Lib**: z. B. ein leichtgewichtiges Utility-CSS; begründen.

**Beispiel:** 2-Spalten-Layout ab 768 px, darunter einspaltig.



## 10 % Formulare (UX & Validierung)

* [X] **Felder** (Text, Email, Number), **Auswahl** (Radio/Checkbox), **Select**.
* [X] **Labels**, `placeholder` sinnvoll, **Fehlermeldungen** verständlich.
* [X] **Client-seitige Validierung** (HTML-Attribute + JS für Feinschliff).
* [ ] **Barrierefreiheit**: `aria-*`, Fokusreihenfolge, Tastaturbedienung.
* [ ] **Datei-Upload** (falls sinnvoll).
* [X] **Submit-UX**: Loading-Zustand, Disable/Enable, Fehler-/Erfolgshinweise.

**Beispiel:** Kontakt-/Anfrageformular mit Musterprüfung (`pattern`) und Live-Hinweisen.



## 10 % JavaScript (Basics & Interaktion)

* [X] **Datentypen, Funktionen, Module**.
* [x] **DOM-Manipulation** (selektieren, ändern, einfügen, entfernen).
* [x] **Events** (Bubbling/Delegation bei Listen/Formularen).
* [x] **Asynchron**: `fetch`, Promises, `async/await`, Fehlerbehandlung.
* [X] **State** im Browser: Local/Session Storage (strukturierte Ablage).

**Beispiel:** Dynamische Liste (Add/Edit/Delete) mit persistiertem State.



## 10 % Datenformate & REST-APIs (Client-Fokus)

* [x] **JSON** abrufen, parsen, darstellen (Liste, Detailansicht).
* [x] **Ladezustände & Fehler** (Empty-State, Retry).
* [ ] **Filter/Suche/Pagination** (Client-seitig).
* [X] **Kleine Daten-Abstraktion** (z. B. `apiClient.ts/js`).

**Beispiel:** Öffentliche API (z. B. Länder, Rezepte, Pokémon) einbinden und Ergebnisse listen.



## 10 % Node.js (leichtgewichtig)

* [X] **npm-Setup** (`package.json`), Scripts (`dev`, `build`, `test`).
* [X] **Einfacher Express-Server**: statische Dateien + 1 JSON-Route (Mock-API).
* [ ] **CORS** verstehen & konfigurieren (falls Frontend getrennt läuft).
* [ ] **Env-Variablen** (ohne Secrets im Repo).

**Hinweis:** Reicht als „Lern-Backend“. **Echte DB** ist **optional** (siehe Bonus). Wir beschäftigen uns in der Lehrveranstaltung Web Service Development mit diesen Themen (Erstellung API, Datenbank Anbindung, ... ).



## 10 % Testing & Code-Quality

* [ ] **UI-/E2E-Tests** mit Playwright (mind. 3 relevante Szenarien).
* [ ] **Unit-Tests** für 1–2 zentrale Funktionen (z. B. Datenformatierung).
* [ ] **Linting/Formatting** (ESLint + Prettier) mit npm-Scripts.
* [ ] **CI-Check** (lokal reicht, falls keine CI verfügbar): `npm test` läuft „grün“.

**Beispiele für UI-Tests:** Formularvalidierung, Suchfilter, Persistenz per Local Storage.



## 15 % Dokumentation & Reflexion

* [ ] **README (root)**: Projektpitch, Features, Tech-Stack, Start/Build/Test-Anleitung, Architektur-Skizze.
* [ ] **README (project)**: Use-Cases, API-Notizen, Entscheidungen (Architecture Decisions Records light).
* [ ] **Reflexion pro Einheit** `reflection_<Nachname>.md`: Was gelernt? Herausforderungen? Nächste Schritte?
* [ ] **Screenshots/GIFs** der Kernfeatures, ggf. kurzer **Demo-Clip**.
* [ ] **Quellen** mit kurzer Relevanz-Erläuterung.



## 15 % Individuelle Schwerpunkte

Zeigen Sie „eigene Handschrift“ über den Pflichtteil hinaus:

* [ ] Schwerpunkt im README klar beschrieben (Motivation & Nutzen).
* [ ] Technische Umsetzung & Entscheidung nachvollziehbar.
* [ ] **Vorführbar** im Abgabegespräch.

**Beispiele:**
PWA (Offline-Cache, Manifest, Service Worker), komplexere Formular-Logik mit schrittweisem Wizard, kleines Komponenten-System, Client-Side-Routing, Accessibility-Audit & Fixes, einfache i18n, Chart-Visualisierung, Micro-State-Management, kleine DB-Anbindung (z. B. SQLite/Prisma) oder Auth-Demo (Mock).



# Abnahmegespräch

* **~20 Min** live (online/vor Ort): Kurz-Demo, Architektur-Gedanken, Tests, Lessons Learned.
* Check an der **Übungs-Checkliste** (diese Datei).
* Sie sollten das Projekt **lokal starten** und 1–2 **Tests live ausführen** können.


# Bonus (0–10 %)

* **TypeScript (+0–6 %)**: Strikte Typen, Interfaces, Utility-Typen, Typ-sicherer API-Client.
* **PWA/Hosting (+0–4 %)**: Manifest, Service Worker, Deployment (z. B. FH-Server).
* **Datenbank/Server (+0–10 %)**: Einfache Persistenz (Datei/SQLite), minimale CRUD-Route.

> Bonus beeinflusst Note positiv, nicht notwendig für 100 %
> Bonus nie anstelle von Kernanforderungen – nur **on top**.


# Mini-Beispiele/Startpunkte

* **Rezept-Finder:** Suche (Form), Ergebnisliste (API), Detailansicht, Favoriten (Local Storage), 3 Playwright-Tests.
* **Budget-Tracker:** Eingabeformular, Übersicht (Tabelle/Chart), Filter/Export (CSV), Persistenz (Local Storage).
* **Event-Board:** Events von öffentlicher API, Client-Filter, Offline-Fallback (PWA-Bonus).



# Abgabehinweise

* **Git-URL** vollständig angeben.
* **Startbefehl** (z. B. `npm install && npm run dev`) muss ohne Nacharbeit laufen.
* **Tests** ausführbar (`npm test`).
