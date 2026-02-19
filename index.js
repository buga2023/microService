require('dotenv-safe').config();
const express = require("express");
// const moviesRouter = require("./api/rotas/moviesRotas"); // Temporarily disabled as file is missing
const emailRouter = require("./api/rotas/emailRotas");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
// app.use("/movies", moviesRouter);
app.use("/email", emailRouter);

app.get("/", (req, res) => {
  res.json({ message: "API de Filmes", docs: "/email/send" });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
