const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const dbPath = path.join(__dirname, "database.json");

// GET all scanned text
app.get("/scans", (req, res) => {
    const data = JSON.parse(fs.readFileSync(dbPath));
    res.json(data.scans);
});

// SAVE scanned text
app.post("/scans", (req, res) => {
    const { text } = req.body;

    const data = JSON.parse(fs.readFileSync(dbPath));
    data.scans.push({
        id: Date.now(),
        text: text
    });

    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));

    res.json({ message: "Saved successfully!" });
});

app.listen(5000, () => {
    console.log("Backend running on port 5000");
});
