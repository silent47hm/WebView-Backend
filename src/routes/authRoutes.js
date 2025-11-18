const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const requireRole = require("../middleware/requireRole");
const {
  register,
  adminRegister,
  login,
} = require("../controllers/authController");

// Public Register
router.post("/register", register);

// Public Login
router.post("/login", login);

// Super Admin can create Admin users
router.post(
  "/admin-register",
  auth,
  requireRole("SUPER_ADMIN"),
  adminRegister
);

module.exports = router;
