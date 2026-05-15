const errorHandler = (err, req, res, next) => {
  if (err.code === "P2025") {
    return res.status(404).json({
      message: "Data not found"
    });
  }

  if (err.code === "P2003") {
    return res.status(400).json({
      message: "Relasi tidak valid. Pastikan perusahaanId atau pembimbingId tersedia."
    });
  }

  if (err.name === "SyntaxError" && err.status === 400 && "body" in err) {
    return res.status(400).json({
      message: "Invalid JSON body"
    });
  }

  console.error(err);

  return res.status(500).json({
    message: "Internal server error"
  });
};

module.exports = errorHandler;
