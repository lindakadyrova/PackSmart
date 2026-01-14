const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();
const dataFile = path.join(__dirname, "../data.json");

function saveData(name, age, method) {
  try {
    let data = [];
    if (fs.existsSync(dataFile)) {
      const fileContent = fs.readFileSync(dataFile, "utf8");
      data = JSON.parse(fileContent);
    }

    data.push({
      name: name,
      age: parseInt(age),
      method: method,
      date: new Date().toLocaleString("de-DE"),
    });

    fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
    console.log(`Gespeichert: ${name}, ${age}, ${method}`);
    return true;
  } catch (err) {
    console.error("Speichern fehlgeschlagen:", err);
    return false;
  }
}

function validateFormData(name, age) {
  const errors = [];

  if (!name || name.trim() === "") {
    errors.push("Name ist erforderlich");
  } else if (name.length < 2) {
    errors.push("Name muss mindestens 2 Zeichen lang sein");
  } else if (name.length > 50) {
    errors.push("Name darf maximal 50 Zeichen lang sein");
  } else if (/.*[0-9].*/.test(name)) {
    errors.push("Name darf keine Zahlen enthalten");
  }

  if (!age || age === "") {
    errors.push("Alter ist erforderlich");
  } else {
    const ageNum = parseInt(age);
    if (isNaN(ageNum)) {
      errors.push("Alter muss eine Zahl sein");
    } else if (ageNum < 0 || ageNum > 150) {
      errors.push("Alter muss zwischen 0 und 150 liegen");
    }
  }

  return {
    isValid: errors.length === 0,
    errors: errors,
  };
}

router.get("/submit", (req, res) => {
    console.log("GET-Anfrage erhalten:", req.query);
    const { name, age } = req.query;
    const validation = validateFormData(name, age);

    if (!validation.isValid) {
        console.log("GET Validierungsfehler:", validation.errors);
        res.status(400).send(`
            <h1>Validierungsfehler (GET)</h1>
            <ul>${validation.errors
                .map((err) => `<li>${err}</li>`)
                .join("")}</ul>
            <a href="/">Zurück zum Formular</a>
        `);
        return;
    }

    const saved = saveData(name, age, "GET");
    
    // HIER DIE BESTÄTIGUNG
    res.send(`
        <h1>Daten empfangen (GET)</h1>
        <p>Name: ${name}</p>
        <p>Alter: ${age}</p>
        <p>Daten wurden gespeichert!</p>
        <a href="/">Neue Eingabe</a>
    `);
});
router.post("/submit", (req, res) => {
  console.log("POST-Anfrage erhalten:", req.body);
  const { name, age } = req.body;
  const validation = validateFormData(name, age);

  if (!validation.isValid) {
    console.log("POST Validierungsfehler:", validation.errors);
    res.status(400).send(`
      <h1>Validierungsfehler (POST)</h1>
      <ul>${validation.errors
        .map((err) => `<li>${err}</li>`)
        .join("")}</ul>
      <a href="/">Zurück zum Formular</a>
    `);
    return;
  }

  const saved = saveData(name, age, "POST");
  
  // HIER DIE BESTÄTIGUNG FÜR POST
  res.send(`
    <h1>Daten empfangen (POST)</h1>
    <p>Name: ${name}</p>
    <p>Alter: ${age}</p>
    <p>Daten wurden gespeichert!</p>
    <a href="/">Neue Eingabe</a>
  `);
});

module.exports = router;
