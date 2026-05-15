const prisma = require("../lib/prisma");
const asyncHandler = require("../utils/asyncHandler");

const includeRelations = {
  perusahaan: true,
  pembimbing: true
};

const getAllSiswa = asyncHandler(async (req, res) => {
  const siswa = await prisma.siswa.findMany({
    orderBy: { namaSiswa: "asc" },
    include: includeRelations
  });

  res.json({
    message: "Data siswa berhasil diambil",
    data: siswa
  });
});

const getSiswaById = asyncHandler(async (req, res) => {
  const siswa = await prisma.siswa.findUnique({
    where: { id: req.params.id },
    include: includeRelations
  });

  if (!siswa) {
    return res.status(404).json({ message: "Siswa tidak ditemukan" });
  }

  return res.json({
    message: "Data siswa berhasil diambil",
    data: siswa
  });
});

const createSiswa = asyncHandler(async (req, res) => {
  const siswa = await prisma.siswa.create({
    data: {
      namaSiswa: req.body.namaSiswa,
      perusahaanId: req.body.perusahaanId,
      pembimbingId: req.body.pembimbingId
    },
    include: includeRelations
  });

  res.status(201).json({
    message: "Siswa berhasil dibuat",
    data: siswa
  });
});

const updateSiswa = asyncHandler(async (req, res) => {
  const siswa = await prisma.siswa.update({
    where: { id: req.params.id },
    data: {
      namaSiswa: req.body.namaSiswa,
      perusahaanId: req.body.perusahaanId,
      pembimbingId: req.body.pembimbingId
    },
    include: includeRelations
  });

  res.json({
    message: "Siswa berhasil diupdate",
    data: siswa
  });
});

const deleteSiswa = asyncHandler(async (req, res) => {
  await prisma.siswa.delete({
    where: { id: req.params.id }
  });

  res.json({
    message: "Siswa berhasil dihapus"
  });
});

module.exports = {
  getAllSiswa,
  getSiswaById,
  createSiswa,
  updateSiswa,
  deleteSiswa
};
