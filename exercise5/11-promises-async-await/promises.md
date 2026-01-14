## Promises, `async`/`await` und asynchrones JavaScript – Grundlagen vor der Übung

Bevor Sie in die Übung einsteigen, ist wichtig, dass Sie das **Grundprinzip von asynchronem Code in JavaScript** verstehen – insbesondere **Promises** und **`async`/`await`**.

Wenn Sie tiefer einsteigen möchten, ist die MDN-Dokumentation eine sehr gute Referenz, z. B.:

* Einführung in asynchrones JavaScript ([MDN Web Docs][1])
* Promises im Überblick ([MDN Web Docs][2])
* `async function` und `await` ([MDN Web Docs][3])

Im Folgenden bekommen Sie eine zusammenhängende Erklärung als „Vorwissen“ zur Übung 11.

---

## 1. Warum asynchron?

Im Browser gibt es viele Operationen, die **Zeit benötigen**:

* Daten von einem Server laden (HTTP-Request)
* Dateien lesen
* Timer (z. B. `setTimeout`)
* Zugriff auf Hardware (z. B. Kamera, Geolocation)

JavaScript läuft im Browser im Normalfall **in einem Thread**. Wenn eine zeitaufwändige Operation blockieren würde, wäre die Seite in dieser Zeit „eingefroren“ – kein Scrollen, keine Klicks, keine Updates.

Darum werden solche Operationen **asynchron** ausgeführt:

* Die zeitaufwändige Aufgabe startet,
* JavaScript läuft weiter,
* das Ergebnis kommt „später“ zurück.

Früher wurde das vor allem mit **Callbacks** gelöst. Das wurde schnell unübersichtlich („Callback-Hell“). Promises und `async`/`await` sind die moderne Lösung.

---

## 2. Was ist ein Promise?

Ein **Promise** ist ein JavaScript-Objekt, das einen Wert **in der Zukunft** repräsentiert. MDN beschreibt ein Promise als „Stellvertreter für einen Wert, der möglicherweise noch nicht bekannt ist, wenn das Versprechen erstellt wird“ ([MDN Web Docs][2]).

Ein Promise hat drei mögliche Zustände:

1. `pending` – die Operation läuft noch,
2. `fulfilled` – die Operation wurde erfolgreich abgeschlossen, es gibt einen Wert,
3. `rejected` – die Operation ist fehlgeschlagen, es gibt einen Fehlergrund.

Statt einem Callback übergeben Sie bei Promises **später** die Reaktionsfunktionen:

* mit `.then(...)` für Erfolg,
* mit `.catch(...)` für Fehler,
* mit `.finally(...)` für „immer am Ende“ ([MDN Web Docs][4]).

### Einfaches Beispiel für ein Promise

```javascript
function waitOneSecond() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve('Eine Sekunde ist vorbei');
        }, 1000);
    });
}

// Verwendung:
waitOneSecond().then((message) => {
    console.log(message);
});
```

Was hier passiert:

* `waitOneSecond()` gibt **sofort** ein Promise zurück (Zustand `pending`).
* Nach 1 Sekunde ruft `setTimeout` die Funktion auf, und `resolve('…')` setzt das Promise auf `fulfilled`.
* Die Funktion in `.then(...)` wird dann mit dem Wert `'Eine Sekunde ist vorbei'` aufgerufen.

---

## 3. Promise-Verkettung (Chaining)

Promises können **verkettet** werden. Jede `.then(...)`-Methode gibt wieder ein Promise zurück. Das ermöglicht lineare Abläufe, ohne tiefe Verschachtelung.

```javascript
waitOneSecond()
    .then((message) => {
        console.log(message);
        return 'Nächster Schritt';
    })
    .then((next) => {
        console.log(next); // "Nächster Schritt"
    })
    .catch((error) => {
        console.error('Fehler:', error);
    });
```

* Wenn irgendwo ein Fehler (z. B. `reject(...)` oder ein Exception) auftritt, landet er im **nächsten** `.catch(...)`.
* Mit `.finally(...)` können Sie Code ausführen, der **immer** laufen soll – egal ob Erfolg oder Fehler, z. B. um einen Button wieder zu aktivieren.

---

## 4. `async`/`await`: „Schönere“ Schreibweise für Promises

`async`/`await` ist **kein Ersatz** für Promises, sondern eine **andere Schreibweise**, die auf Promises aufbaut.

* `async` markiert eine Funktion als **asynchron**.
* `await` wartet innerhalb einer `async`-Funktion auf das Ergebnis eines Promises, ohne den kompletten Thread zu blockieren.

MDN beschreibt `async function` so, dass damit „asynchrones, auf Promises basierendes Verhalten in einem saubereren Stil“ geschrieben werden kann, ohne Promise-Ketten explizit zu konfigurieren ([MDN Web Docs][3]).

### Beispiel: `.then(...)` vs. `async`/`await`

Mit `.then(...)`:

```javascript
waitOneSecond()
    .then((message) => {
        console.log(message);
        return waitOneSecond();
    })
    .then((message2) => {
        console.log('Noch einmal:', message2);
    })
    .catch((error) => {
        console.error('Fehler:', error);
    });
```

Mit `async`/`await`:

```javascript
async function run() {
    try {
        const message = await waitOneSecond();
        console.log(message);

        const message2 = await waitOneSecond();
        console.log('Noch einmal:', message2);
    } catch (error) {
        console.error('Fehler:', error);
    }
}

run();
```

Vorteile von `async`/`await`:

* Der Code **liest sich wie synchroner Code**, obwohl er asynchron ist.
* Fehlerbehandlung funktioniert wie gewohnt mit `try { … } catch { … }`.
* Längere Abläufe bleiben übersichtlich, auch wenn viele Schritte nacheinander passieren.

---

## 5. Wichtige Punkte zu `async`-Funktionen

1. Eine `async`-Funktion **gibt immer ein Promise zurück**.
   Wenn Sie `return 42;` schreiben, steckt dahinter intern `return Promise.resolve(42);`.

2. `await` kann nur **innerhalb** einer `async`-Funktion verwendet werden (mit wenigen Ausnahmen wie „Top-Level await“ in ES-Modulen).

3. Wenn innerhalb einer `async`-Funktion ein Fehler auftritt oder ein `await` auf einem Promise landet, das `rejected` wird, wird das zurückgegebene Promise **abgelehnt** und kann mit `.catch(...)` oder `try/catch` behandelt werden.

Beispiel:

```javascript
async function example() {
    const value = await Promise.resolve(123);
    return value * 2;
}

// entspricht:
example().then((result) => {
    console.log(result); // 246
});
```

---

## 6. Zusammenspiel mit `fetch`

In modernen Webanwendungen treffen Sie Promises ständig, z. B. beim **Datenladen mit `fetch`**:

```javascript
fetch('https://example.com/api/data')
    .then(response => response.json())
    .then(data => {
        console.log('Daten:', data);
    })
    .catch(error => {
        console.error('Fehler beim Laden:', error);
    });
```

Mit `async`/`await`:

```javascript
async function loadData() {
    try {
        const response = await fetch('https://example.com/api/data');

        if (!response.ok) {
            throw new Error(`HTTP-Fehler: ${response.status}`);
        }

        const data = await response.json();
        console.log('Daten:', data);
    } catch (error) {
        console.error('Fehler beim Laden:', error);
    }
}

loadData();
```

Genau dieses Muster werden Sie später in den Übungen für **`fetch`** und API-Anbindung nutzen.

---

## 7. Wie dieses Know-how in der Übung 11 eingesetzt wird

In der Übung 11 werden Sie:

1. Eine kleine HTML-Seite mit Button und Ausgabebereichen erstellen.
2. Eine Funktion schreiben, die ein Promise zurückgibt und mit `setTimeout` eine **verzögerte Antwort** simuliert.
3. Zuerst mit `.then(...)`/`.catch(...)` arbeiten.
4. Dann auf `async`/`await` umstellen.
5. Einen Fehlerszenario simulieren (`reject(...)`) und mit `try/catch` im UI sauber behandeln.

Das Ziel ist nicht nur, „irgendwie den Code zum Laufen zu bringen“, sondern zu verstehen:

* **Was** ein Promise ist und **warum** es verwendet wird.
* **Wie** `async`/`await` denselben Mechanismus nutzbar macht – nur besser lesbar.
* **Wie** Sie Ladezustände und Fehler in der Oberfläche abbilden.

Wenn das klar ist, sind Sie sehr gut vorbereitet für die nächsten Schritte:

* `fetch`-Requests gegen echte APIs,
* Laden von Daten in Single-Page-Anwendungen,
* und später komplexere Szenarien wie mehrere Requests parallel (`Promise.all`) ([MDN Web Docs][5]).


[1]: https://developer.mozilla.org/de/docs/Learn_web_development/Extensions/Async_JS/Introducing?utm_source=chatgpt.com "Einführung in asynchrones JavaScript - Lernen Webentwicklung | MDN"
[2]: https://developer.mozilla.org/de/docs/Web/JavaScript/Reference/Global_Objects/Promise?utm_source=chatgpt.com "Promise - JavaScript | MDN"
[3]: https://developer.mozilla.org/de/docs/Web/JavaScript/Reference/Statements/async_function?utm_source=chatgpt.com "async function - JavaScript | MDN"
[4]: https://developer.mozilla.org/de/docs/Web/JavaScript/Reference/Global_Objects/Promise/then?utm_source=chatgpt.com "Promise.prototype.then () - JavaScript | MDN"
[5]: https://developer.mozilla.org/de/docs/Web/JavaScript/Reference/Global_Objects/Promise/all?utm_source=chatgpt.com "Promise.all () - JavaScript | MDN"
