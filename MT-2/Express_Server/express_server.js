const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();

function servePage(res, file) {
    fs.readFile(path.join(__dirname, file), "utf8", (err, data) => {
        if (err) {
            return res.status(500).send("Error reading file");
        }
        res.send(data);
    });
}

app.get("/", (req, res) => {
    servePage(res, "index.html");
});

app.get("/about", (req, res) => {
    servePage(res, "about.html");
});

app.get("/contact", (req, res) => {
    servePage(res, "contact.html");
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});