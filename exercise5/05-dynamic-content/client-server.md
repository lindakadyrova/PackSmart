
Diese Projektstruktur befindet sich auf "irgendeinen Server"

   ```
   project-root/
   ├── public/                          <<< "statischen Inhalt"
   │   ├── index.html
   │   └── about.html
   ├── src/
   │   ├── routes/
   │   │   ├── staticRoutes.js
   │   │   └── dynamicRoutes.js         ---> /dynamic/time bzw. /dynamic/quote
                                        ---> userRoutes.js --> /users/<id> oder /users 
   │   └── app.js
   ├── .env
   ├── package.json
   └── README.md
   ```

## dynamischer Inhalt -> /src/...
- Uhrzeit
- Datenbankabfragen
  - SQL: SELECT * FROM <table>
  - SELECT * FROM animals                             <<< alle Tiere                             ---> Übersicht
  - SELECT * FROM animals WHERE species LIKE "cat"    <<< alle Katzen
  - SELECT * FROM animals WHERE species LIKE "dog"    <<< alle Hunde
  - SELECT * FROM users                               <<< alle Benutzer  --> Benutzerübersicht   ---> Übersicht               --> http://localhost:3000/users
  - SELECT * FROM users WHERE username LIKE "mulm"    <<< Benutzer Ulm   --> Benutzerprofile     ---> Detailansicht / Profil  --> http://localhost:3000/users/mulm od http://localhost:3000/users/42
  - SELECT * FROM users WHERE username LIKE "kramer"  <<< Benutzer Kramer--> Benutzerprofile     ---> Detailansicht / Profil  --> http://localhost:3000/users/kramer od http://localhost:3000/users/43

## statischer Inhalt -> /public
- HTML Dateien
- CSS (StyleSheets)
- JavaScript (Client / UI)
- Images (Bilder)
- Videos
- ...

alle Dateien, die abgspeichert werden und "irgendwann" von "irgendwen" über das Internet aufgerufen werden UND genauso wie gespeichert auch ausgeliefert werden.

Request -> Server sucht "statischen Content" -> liefert den aus (Response) -> Browser (Client) übernimmt mit Rendering, dazu gehören HTML, CSS und JS