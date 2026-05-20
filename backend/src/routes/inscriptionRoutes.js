const express = require("express");

const router = express.Router();

const {
  createInscription,
  getMyInscriptions,
} = require("../controllers/inscriptionController");

const {
  protect,
} = require("../middlewares/authMiddleware");

const {
  authorize,
} = require("../middlewares/roleMiddleware");


//STUDENT ONLY


router.post(
  "/",
  protect,
  authorize("STUDENT"),
  createInscription
);

router.get(
  "/me",
  protect,
  authorize("STUDENT"),
  getMyInscriptions
);

module.exports = router;