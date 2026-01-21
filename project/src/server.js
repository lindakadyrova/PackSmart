import express from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import cors from "cors";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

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

app.listen(PORT, () => console.log(`Server: http://localhost:${PORT}`));