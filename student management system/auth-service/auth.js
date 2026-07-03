const jwt = require("jsonwebtoken");

exports.login = (req, res) => {

    const token = jwt.sign(
        { username: "admin" },
        "secretkey",
        { expiresIn: "1h" }
    );

    res.json({
        message: "Login Successful",
        token
    });
}