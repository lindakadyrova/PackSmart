import express from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import cors from "cors";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const app = express();

// Pfade zu den Dateien im /src Ordner
const citiesPath = path.join(__dirname, "cities.json");
const itemsPath = path.join(__dirname, "items.json");
const publicPath = path.join(__dirname, "..", "public");

// Middleware
app.use(express.json());
app.use(cors());
app.use(express.static(publicPath)); // Serviert index.html, css, js automatisch

// API Route: Städte validieren
app.get("/api/cities", (req, res) => {
    fs.readFile(citiesPath, "utf8", (err, data) => {
        if (err) return res.status(500).send("Error reading cities.json");
        res.json(JSON.parse(data));
    });
});

// API Route: Pack-Items/Regeln laden
app.get("/api/items", (req, res) => {
    fs.readFile(itemsPath, "utf8", (err, data) => {
        if (err) return res.status(500).send("Error reading items.json");
        res.json(JSON.parse(data));
    });
});

app.listen(PORT, () => {
    console.log(`Server läuft: http://localhost:${PORT}`);
});