const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));


app.post("/save", (req, res) => {

    const { message, date } = req.body;

    if (!message || !date) {
        return res.send("Missing data");
    }

    const data = JSON.parse(fs.readFileSync("data.json"));

    data.push({ message, date });

    fs.writeFileSync("data.json", JSON.stringify(data, null, 2));

    res.send("Capsule Saved!");
});

/* ✅ Open Capsule */
app.post("/open", (req, res) => {

    const { index } = req.body;

    const data = JSON.parse(fs.readFileSync("data.json"));
    const capsule = data[index];

    if (!capsule) {
        return res.send("Capsule not found");
    }

    const now = new Date();
    const unlockDate = new Date(capsule.date);

    if (now < unlockDate) {
        return res.send("⛔ Capsule Locked!");
    }

    res.send(capsule.message);
});

app.listen(PORT, () => {
    console.log(`Running at http://localhost:${PORT}`);
});
