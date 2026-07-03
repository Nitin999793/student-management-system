const express = require("express");
const { getStudents } = require("./students");

const app = express();

app.get("/students", getStudents);

app.listen(5002, () => {
    console.log("Student Service Running");
});