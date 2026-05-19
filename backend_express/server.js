require("dotenv").config();

const express = require("express");
const cors = require("cors");

const usersRoutes = require("./routes/user.js");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/users", usersRoutes);

app.listen(process.env.PORT, () => {
  console.log(
    `Servidor rodando na porta ${process.env.PORT}`
  );
});