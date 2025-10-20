const express = require("express");
const router = express.Router();
const taskController = require("../controller/task");

router.post("/create", taskController.createTask);

router.post("/group-by-project", taskController.getTasksByProject);

router.post("/get/:id", taskController.getTaskById);

router.post("/update/:id", taskController.updateTask);

router.post("/delete/:id", taskController.deleteTask);

module.exports = router;
