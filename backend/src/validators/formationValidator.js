const validateFormation = (
  req,
  res,
  next
) => {
  const { title, description } =
    req.body;

  if (!title || !description) {
    return res.status(400).json({
      message:
        "Titre et description requis",
    });
  }

  next();
};

module.exports = {
  validateFormation,
};