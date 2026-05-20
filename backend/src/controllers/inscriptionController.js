const prisma =require("../../prisma/client")


//CREATE INSCRIPTION

const createInscription = async (
  req,
  res
) => {
  try {
    const { formationId } = req.body;

    
  //Vérifier formation
    
    const formation =
      await prisma.formation.findUnique({
        where: {
          id: formationId,
        },
      });

    if (!formation) {
      return res.status(404).json({
        message: "Formation introuvable",
      });
    }

   
     // Vérifier inscription existante
   
    const existingInscription =
      await prisma.inscription.findUnique({
        where: {
          studentId: req.user.id,
          formationId: formationId,
        },
      });

    if (existingInscription) {
      return res.status(400).json({
        message:
          "Déjà inscrit à cette formation",
      });
    }

    
    //  Créer inscription
    
    const inscription =
      await prisma.inscription.create({
        data: {
          studentId: req.user.id,
          formationId,
        },
      });

    return res.status(201).json({
      message:
        "Inscription réussie",
      inscription,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Erreur serveur",
    });
  }
};


//GET MY INSCRIPTIONS
const getMyInscriptions =
  async (req, res) => {
    try {
      const inscriptions =
        await prisma.inscription.findMany({
          where: {
            studentId: req.user.id,
          },
          include: {
            formation: true,
          },
        });

      return res.json(inscriptions);
    } catch (error) {
      console.error(error);

      return res.status(500).json({
        message: "Erreur serveur",
      });
    }
  };

module.exports = {
  createInscription,
  getMyInscriptions,
};