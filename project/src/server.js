import express from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import cors from "cors";
import dotenv from "dotenv";
import fetch from "node-fetch";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.OPENWEATHER_API_KEY;

app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname, "..", "public")));

app.get("/api/items", (req, res) => {
  const itemsPath = path.join(__dirname, "items.json");
  fs.readFile(itemsPath, "utf8", (err, data) => {
    if (err) return res.status(500).json({ error: "Items nicht gefunden" });
    res.json(JSON.parse(data));
  });
});

app.get("/api/weather", async (req, res) => {
  const { city, date } = req.query;
  try {
    const geoRes = await fetch(
      `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${API_KEY}`,
    );
    const geoData = await geoRes.json();

    if (!geoData.length)
      return res.status(404).json({ error: "City not found" });

    const { lat, lon, name } = geoData[0];

    // 2. Wetter-Daten
    const weatherUrl = `https://api.openweathermap.org/data/3.0/onecall/day_summary?lat=${lat}&lon=${lon}&date=${date}&appid=${API_KEY}&units=metric`;
    const weatherRes = await fetch(weatherUrl);
    const weatherData = await weatherRes.json();

    res.json({ cityName: name, weather: weatherData });
  } catch (error) {
    res.status(500).json({ error: "Weather API error" });
  }
});

app.listen(PORT, () =>
  console.log(`Server läuft auf: http://localhost:${PORT}`),
);
