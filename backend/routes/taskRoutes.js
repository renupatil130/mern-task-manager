const express = require("express");
const auth = require("../middleware/auth");
const {
  createTask,
  getTasks,
  updateTaskStatus
} = require("../controllers/taskController");

const router = express.Router();

router.post("/", auth, createTask);
router.get("/", auth, getTasks);
router.patch("/:id", auth, updateTaskStatus);

module.exports = router;

