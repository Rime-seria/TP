const prisma =require("../../prisma/client")


//GET ALL FORMATIONS

const getFormations = async (
  req,
  res
) => {
  try {
    const formations =
      await prisma.formation.findMany({
        include: {
          admin: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              email: true,
            },
          },
        },
      });

    return res.json(formations);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Erreur serveur",
    });
  }
};

//CREATE FORMATION

const createFormation = async (
  req,
  res
) => {
  try {
    const { title, description } =
      req.body;

    const formation =
      await prisma.formation.create({
        data: {
          title,
          description,
          adminId: req.user.id,
        },
      });

    return res.status(201).json({
      message:
        "Formation créée avec succès",
      formation,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Erreur serveur",
    });
  }
};

//UPDATE FORMATION

const updateFormation = async (
  req,
  res
) => {
  try {
    const { id } = req.params;

    const { title, description } =
      req.body;

    const formation =
      await prisma.formation.findUnique({
        where: {
          id: Number(id),
        },
      });

    if (!formation) {
      return res.status(404).json({
        message: "Formation introuvable",
      });
    }

    const updatedFormation =
      await prisma.formation.update({
        where: {
          id: Number(id),
        },
        data: {
          title,
          description,
        },
      });

    return res.json({
      message:
        "Formation mise à jour",
      formation: updatedFormation,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Erreur serveur",
    });
  }
};

//DELETE FORMATION

const deleteFormation = async (
  req,
  res
) => {
  try {
    const { id } = req.params;

    const formation =
      await prisma.formation.findUnique({
        where: {
          id: Number(id),
        },
      });

    if (!formation) {
      return res.status(404).json({
        message: "Formation introuvable",
      });
    }

    await prisma.formation.delete({
      where: {
        id: Number(id),
      },
    });

    return res.json({
      message:
        "Formation supprimée avec succès",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Erreur serveur",
    });
  }
};

module.exports = {
  getFormations,
  createFormation,
  updateFormation,
  deleteFormation,
};