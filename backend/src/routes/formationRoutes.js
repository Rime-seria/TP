const express = require("express");

const router = express.Router();

const {
  getFormations,
  createFormation,
  updateFormation,
  deleteFormation,
} = require("../controllers/formationController");

const {
  protect,
} = require("../middlewares/authMiddleware");

const {
  authorize,
} = require("../middlewares/roleMiddleware");

/*
PUBLIC
*/

router.get("/", getFormations);


//ADMIN


router.post(
  "/",
  protect,
  authorize("ADMIN"),
  createFormation
);

router.put(
  "/:id",
  protect,
  authorize("ADMIN"),
  updateFormation
);

router.delete(
  "/:id",
  protect,
  authorize("ADMIN"),
  deleteFormation
);

module.exports = router;