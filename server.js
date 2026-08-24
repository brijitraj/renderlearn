const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("Hello from my Node.js server!");
});

app.get("/api/test", (req, res) => {
    res.json({
        success: true,
        message: "Node.js API is working!"
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});