const validateInscription = (
  req,
  res,
  next
) => {
  const { formationId } = req.body;

 // Vérifier présence formationId
  
  if (!formationId) {
    return res.status(400).json({
      message: "formationId est requis",
    });
  }

  
    //Vérifier type number
  
  if (typeof formationId !== "number") {
    return res.status(400).json({
      message:
        "formationId doit être un nombre",
    });
  }

  next();
};

module.exports = validateInscription;
