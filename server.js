const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Smart Lab Backend Running");
});

app.post("/api/assets/update", (req, res) => {

    console.log("================================");
    console.log("Asset Received");
    console.log(req.body);
    console.log("================================");

    res.json({
        success: true
    });

});

const PORT = 8000;

app.listen(PORT, "0.0.0.0", () => {
    console.log("Server running on port", PORT);
});