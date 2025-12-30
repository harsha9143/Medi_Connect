const express = require("express");

const authController = require("../controllers/authController");

const authRouter = express.Router();

authRouter.post("/user-sign-up", authController.userSignup);
authRouter.post("/doctor-sign-up", authController.doctorSignup);

module.exports = authRouter;
