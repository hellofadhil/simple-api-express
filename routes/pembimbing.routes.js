const router = require("express").Router();

const pembimbingController = require("../controllers/pembimbing.controller");

router.get("/", pembimbingController.getAllPembimbing);
router.get("/:id", pembimbingController.getPembimbingById);
router.post("/", pembimbingController.createPembimbing);
router.put("/:id", pembimbingController.updatePembimbing);
router.delete("/:id", pembimbingController.deletePembimbing);

module.exports = router;
