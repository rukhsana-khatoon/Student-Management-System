const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");

console.log("Register:", typeof authController.registerUser);
console.log("Login:", typeof authController.loginUser);

router.post("/register", authController.registerUser);
router.post("/login", authController.loginUser);

module.exports = router;