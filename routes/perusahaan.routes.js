const router = require("express").Router();

const perusahaanController = require("../controllers/perusahaan.controller");

router.get("/", perusahaanController.getAllPerusahaan);
router.get("/:id", perusahaanController.getPerusahaanById);
router.post("/", perusahaanController.createPerusahaan);
router.put("/:id", perusahaanController.updatePerusahaan);
router.delete("/:id", perusahaanController.deletePerusahaan);

module.exports = router;
