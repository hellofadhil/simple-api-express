const prisma = require("../lib/prisma");
const asyncHandler = require("../utils/asyncHandler");

const getAllPembimbing = asyncHandler(async (req, res) => {
  const pembimbing = await prisma.pembimbing.findMany({
    orderBy: { namaPembimbing: "asc" },
    include: { siswa: true }
  });

  res.json({
    message: "Data pembimbing berhasil diambil",
    data: pembimbing
  });
});

const getPembimbingById = asyncHandler(async (req, res) => {
  const pembimbing = await prisma.pembimbing.findUnique({
    where: { id: req.params.id },
    include: { siswa: true }
  });

  if (!pembimbing) {
    return res.status(404).json({ message: "Pembimbing tidak ditemukan" });
  }

  return res.json({
    message: "Data pembimbing berhasil diambil",
    data: pembimbing
  });
});

const createPembimbing = asyncHandler(async (req, res) => {
  const pembimbing = await prisma.pembimbing.create({
    data: {
      namaPembimbing: req.body.namaPembimbing
    }
  });

  res.status(201).json({
    message: "Pembimbing berhasil dibuat",
    data: pembimbing
  });
});

const updatePembimbing = asyncHandler(async (req, res) => {
  const pembimbing = await prisma.pembimbing.update({
    where: { id: req.params.id },
    data: {
      namaPembimbing: req.body.namaPembimbing
    }
  });

  res.json({
    message: "Pembimbing berhasil diupdate",
    data: pembimbing
  });
});

const deletePembimbing = asyncHandler(async (req, res) => {
  await prisma.pembimbing.delete({
    where: { id: req.params.id }
  });

  res.json({
    message: "Pembimbing berhasil dihapus"
  });
});

module.exports = {
  getAllPembimbing,
  getPembimbingById,
  createPembimbing,
  updatePembimbing,
  deletePembimbing
};
