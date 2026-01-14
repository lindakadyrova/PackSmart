# **Übersicht der Übungen zu Webservern und Datenverarbeitung**

Diese Übersicht enthält eine Reihe von Übungen, um ein tieferes Verständnis für Webserver, HTTP-Kommunikation und grundlegende Datenformate zu entwickeln. Die Übungen sind aufsteigend angeordnet und bieten sowohl theoretische als auch praktische Einblicke. Der Schwerpunkt liegt auf Webservern und dem ersten Umgang mit Datenhandling, insbesondere mit Node.js und einfachen Formularen.

| Nr. | Titel                                                         | Erläuterung                                                                                                                      | Geschätzte Bearbeitungszeit (Anfänger) | Geschätzte Bearbeitungszeit (Fortgeschrittene) |
|-----|---------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------|----------------------------------------|------------------------------------------------|
| 1   | **Einführung in Webserver und HTTP-Request-Response-Zyklus**  | Grundlegende Einführung in den HTTP-Request-Response-Zyklus, um den Kontext der Webkommunikation zu verstehen.                   | 10 bis 20 Minuten                      | 5 bis 10 Minuten                               |
| 2   | **Statische Inhalte und ihre Auslieferung durch Webserver**   | Erklärung, wie Webserver statische Inhalte wie HTML, CSS und JavaScript ausliefern.                                              | 7 bis 15 Minuten                       | 3 bis 7 Minuten                                |
| 3   | **Erstellung und Testen einer einfachen statischen Webseite** | Praktische Übung zur Erstellung einer einfachen Webseite und das Testen auf einem lokalen Server wie Node.js.                    | 15 bis 30 Minuten                      | 7 bis 15 Minuten                               |
| 4*  | **Datenübermittlungsmethoden und Formulare**                  | Vertiefung der Datenübermittlungsmethoden (GET, POST) und Erstellung eines einfachen Formulars zur Datenübertragung.             | 10 bis 20 Minuten                      | 5 bis 10 Minuten                               |
| 5   | **Verarbeitung von statischen und dynamischen Inhalten**      | Unterschiede zwischen statischen und dynamischen Inhalten und deren Verarbeitung durch Webserver.                                | 7 bis 15 Minuten                       | 3 bis 7 Minuten                                |
| 6*  | **Praktische Übung mit PHP und Apache (XAMPP)**               | Einführung in serverseitige Programmierung mit PHP, um einfache statische und dynamische Inhalte zu erzeugen.                    | 15 bis 30 Minuten                      | 7 bis 15 Minuten                               |
| 7*  | **Datenformate im Vergleich: JSON, XML und CSV**              | Analyse und Vergleich gängiger Datenformate für den Datenaustausch und deren Vor- und Nachteile.                                 | 10 bis 20 Minuten                      | 5 bis 10 Minuten                               |
| 8*  | **Verarbeitung von JSON, XML und CSV in JavaScript**          | Praxisnahe Übung zur Verarbeitung dieser Formate in JavaScript mit einem Beispiel für die Städte in der Steiermark.              | 15 bis 30 Minuten                      | 7 bis 15 Minuten                               |
| 9*  | **CORS und Sicherheitskonzepte im Web**                       | Erklärung von Cross-Origin Resource Sharing (CORS) und seiner Bedeutung für den sicheren Datenzugriff über verschiedene Domänen. | 10 bis 20 Minuten                      | 5 bis 10 Minuten                               |
| 10  | **Datenpersistenz und erste Speicherlösungen**                | Einführung in die Speicherung und Bearbeitung von Daten mit Node.js und der Local Storage API.                                   | 20 bis 45 Minuten                      | 10 bis 22 Minuten                              |
| 11  | **Promises & async/await (Basics)**                           | Asynchrone Abläufe mit Promises, dann Umstieg auf async/await, inklusive Fehlerbehandlung.                                       | 20 bis 45 Minuten                      | 15 bis 20 Minuten                              |
| 12  | **fetch & einfache API**                                      | Erste HTTP-Requests mit fetch, GET/POST zu einer einfachen Node-API, Fehlerhandling.                                             | 30 bis 45 Minuten                      | 20 bis 30 Minuten                              |
| 13  | **Single Page Application (DOM-Routing)**                     | Aufbau einer Single-Page-Struktur mit mehreren „Views“, Navigation über JS.                                                      | 30 bis 60 Minuten                      | 20 bis 30 Minuten                              |
| 14  | **SPA + fetch + Node-API**                                    | Kombination von SPA-Navigation mit dynamischen Daten aus der API.                                                                | 45 bis 75 Minuten                      | 30 bis 45 Minuten                              |

## **Gesamtzeit**
- **Anfänger**: ca. **2,5 bis 5 Stunden**
- **Fortgeschrittene**: ca. **1,25 bis 2,5 Stunden**

## **Schwerpunkte und neue Inhalte**

- Übungen mit einem Sternchen (*) kennzeichnen neue Schwerpunkte dieser Lehrveranstaltung:
  - **Datenübermittlungsmethoden und Formulare (4)**
  - **Praktische Übung mit PHP und Apache (XAMPP) (6)**
  - **Datenformate im Vergleich: JSON, XML und CSV (7)**
  - **Verarbeitung von JSON, XML und CSV in JavaScript (8)**
  - **CORS und Sicherheitskonzepte im Web (9)**

### **Details zu den Übungen**

#### **1. Einführung in Webserver und HTTP-Request-Response-Zyklus**
- Vermittlung der Grundlagen zu Webservern, dem HTTP-Protokoll und dem Ablauf von Anfragen und Antworten.
- Verständnis für den Kommunikationsprozess zwischen Client und Server.

#### **2. Statische Inhalte und ihre Auslieferung durch Webserver**
- Erklärungen zu statischen Inhalten wie HTML, CSS und JavaScript und deren Bereitstellung durch Webserver.
- Praktische Beispiele zur Auslieferung und Interpretation durch den Browser.

#### **3. Erstellung und Testen einer einfachen statischen Webseite**
- Schritt-für-Schritt-Anleitung zur Erstellung einer Webseite und Test auf einem lokalen Node.js-Server.
- Demonstration der Funktionalitäten eines einfachen Webservers.

#### **4. Datenübermittlungsmethoden und Formulare**
- Vertiefung zu GET- und POST-Methoden und deren Anwendung in Formularen.
- Implementierung eines Formulars zur Übertragung von Daten an den Server.

#### **5. Verarbeitung von statischen und dynamischen Inhalten**
- Erklärung der Unterschiede zwischen statischen und dynamischen Inhalten.
- Praktische Übungen zur Handhabung von beiden Inhaltstypen.

#### **6. Praktische Übung mit PHP und Apache (XAMPP)**
- Einführung in die serverseitige Verarbeitung mit PHP.
- Praxisbeispiel zur synchronen Verarbeitung und HTML-Auslieferung.

#### **7. Datenformate im Vergleich: JSON, XML und CSV**
- Vergleich gängiger Datenformate für die Datenübertragung.
- Vor- und Nachteile der jeweiligen Formate in der Webentwicklung.

#### **8. Verarbeitung von JSON, XML und CSV in JavaScript**
- Praxisübung zur Verarbeitung und Anzeige von Datenformaten wie JSON, XML und CSV in JavaScript.
- Anwendung der Formate am Beispiel einer Liste von Ortschaften.

#### **9. CORS und Sicherheitskonzepte im Web**
- Erklärung und Bedeutung von CORS (Cross-Origin Resource Sharing) für sichere Datenübertragung.
- Anwendung von CORS in Webprojekten zur Einhaltung von Sicherheitsstandards.

#### **10. Datenpersistenz und erste Speicherlösungen**
- Einführung in die Speicherung und Bearbeitung von Daten mit Node.js und der Local Storage API.
- Anwendung von Datenpersistenztechniken zur Verwaltung von lokal gespeicherten Daten.

Diese Übungen bieten eine umfassende Einführung und Vertiefung im Bereich Webserver und grundlegende Datenverarbeitung. Sie sind speziell darauf ausgelegt, Ihnen ein Verständnis für die zugrunde liegende Technologie und deren Anwendung in der Praxis zu vermitteln.
```