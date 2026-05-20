const express = require("express");

const router = express.Router();


//CONTROLLERS

const {register,login,me,logout,} = require("../controllers/authController");


//MIDDLEWARES

const {
  protect,
} = require("../middlewares/authMiddleware");


//VALIDATORS

const {
  validateRegister,
  validateLogin,
} = require("../validators/authValidator");


// Register
router.post("/register",validateRegister,register);

// Login
router.post( "/login",validateLogin,login);

// Current user
router.get("/me",protect,me);

// Logout
router.post("/logout",logout);

module.exports = router;