const express = require("express");
const {
  createUser,
  loginUser,
  getUser,
  getUsers,
  updateUser,
  deleteUser,
} = require("../controllers/userController");
const { verifyToken, verifyRole } = require("../middleware/verify");
const router = express.Router();


router.post("/", createUser);
router.post("/login", loginUser);
router.get("/user", verifyToken, getUser);
router.get("/", getUsers);
router.put("/user/update", verifyToken, updateUser);
router.delete("/user/delete", verifyToken, deleteUser);

module.exports = router;