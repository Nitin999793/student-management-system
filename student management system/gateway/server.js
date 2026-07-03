const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

app.use("/auth", async (req, res) => {
    const response = await axios({
        method: req.method,
        url: "http://localhost:5001" + req.originalUrl,
        data: req.body
    });

    res.json(response.data);
});

app.use("/students", async (req, res) => {
    const response = await axios({
        method: req.method,
        url: "http://localhost:5002" + req.originalUrl,
        data: req.body
    });

    res.json(response.data);
});

app.listen(5000, () => {
    console.log("Gateway Running on 5000");
});