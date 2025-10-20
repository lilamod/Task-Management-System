const router = require("express").Router();

router.use("/auth", require("./auth"));
router.use("/project", require("./project"));
router.use("/task", require("./task"))
router.use("/ai", require("./aiRoutes"))

module.exports = router;