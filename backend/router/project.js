const express = require("express");
const router = express.Router();
const projectController = require("../controller/project");

router.post("/create", projectController.createProject);
router.post("/update/:id", projectController.updateProject)
router.post("/delete/:id", projectController.deleteProject);
router.post("/list", projectController.listOfProject);
router.post("/get/:id", projectController.getProject)

module.exports = router;