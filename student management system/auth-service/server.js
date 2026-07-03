const express = require("express");
const { login } = require("./auth");

const app = express();
app.use(express.json());

app.post("/auth/login", login);

app.listen(5001, () => {
    console.log("Auth Service Running");
});