const router = require("express").Router();

const pembimbingRoutes = require("./pembimbing.routes");
const perusahaanRoutes = require("./perusahaan.routes");
const siswaRoutes = require("./siswa.routes");

router.use("/pembimbing", pembimbingRoutes);
router.use("/perusahaan", perusahaanRoutes);
router.use("/siswa", siswaRoutes);

module.exports = router;
