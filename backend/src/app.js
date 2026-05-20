const express = require("express");

const cors = require("cors");

const cookieParser = require("cookie-parser");

const authRoutes = require("./routes/authRoute");

const formationRoutes = require(
  "./routes/formationRoutes"
);

const inscriptionRoutes = require(
  "./routes/inscriptionRoutes"
);

const app = express();

//MIDDLEWARES

app.use(express.json());

app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);


//ROUTES


app.use("/api/auth", authRoutes);

app.use(
  "/api/formations",
  formationRoutes
);

app.use(
  "/api/inscriptions",
  inscriptionRoutes
);

module.exports = app;