const express = require('express');
const {
    registerUser,
    loginUser,
    logoutUser, changePassword, deleteMyAccount, getAllUser
} = require("../controller/userController");
const protect = require("../middelwares/authMiddelwares");

const router = express.Router();

// Define your routes here
router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);
router.post("/changepassword", protect, changePassword);
router.delete("/delete-account", protect, deleteMyAccount);

// get all user routes
router.get("/get-all-users", protect, getAllUser);

module.exports = router;