const express = require("express");
const {
  registerUser,
  loginUser,
  getProfile,
  deleteUser,
} = require("../controllers/auth.controller");
const router = express.Router();
const { Protect, Admin } = require("../middleware/auth.Middleware");
const authorization = require("../middleware/roleBased.Middleware");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", Protect, getProfile);
router.delete("/profile/:id", Protect, authorization("admin"), deleteUser);

module.exports = router;
