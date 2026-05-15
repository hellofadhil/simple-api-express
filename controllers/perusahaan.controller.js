const prisma = require("../lib/prisma");
const asyncHandler = require("../utils/asyncHandler");

const getAllPerusahaan = asyncHandler(async (req, res) => {
  const perusahaan = await prisma.perusahaan.findMany({
    orderBy: { namaPerusahaan: "asc" },
    include: { siswa: true }
  });

  res.json({
    message: "Data perusahaan berhasil diambil",
    data: perusahaan
  });
});

const getPerusahaanById = asyncHandler(async (req, res) => {
  const perusahaan = await prisma.perusahaan.findUnique({
    where: { id: req.params.id },
    include: { siswa: true }
  });

  if (!perusahaan) {
    return res.status(404).json({ message: "Perusahaan tidak ditemukan" });
  }

  return res.json({
    message: "Data perusahaan berhasil diambil",
    data: perusahaan
  });
});

const createPerusahaan = asyncHandler(async (req, res) => {
  const perusahaan = await prisma.perusahaan.create({
    data: {
      namaPerusahaan: req.body.namaPerusahaan
    }
  });

  res.status(201).json({
    message: "Perusahaan berhasil dibuat",
    data: perusahaan
  });
});

const updatePerusahaan = asyncHandler(async (req, res) => {
  const perusahaan = await prisma.perusahaan.update({
    where: { id: req.params.id },
    data: {
      namaPerusahaan: req.body.namaPerusahaan
    }
  });

  res.json({
    message: "Perusahaan berhasil diupdate",
    data: perusahaan
  });
});

const deletePerusahaan = asyncHandler(async (req, res) => {
  await prisma.perusahaan.delete({
    where: { id: req.params.id }
  });

  res.json({
    message: "Perusahaan berhasil dihapus"
  });
});

module.exports = {
  getAllPerusahaan,
  getPerusahaanById,
  createPerusahaan,
  updatePerusahaan,
  deletePerusahaan
};
