const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cards = require("./routes/card");
const errorHandler = require("./middlewaresError/middlewaresError");
const usuarios = require("./routes/users");
const { createUser, login } = require("./controllers/user");
const { activityLogger, activityLoggerError } = require("./middlewares/logger");
const auth = require("./middlewares/auth");

// const corsOptions = {
//   origin: process.env.BASE_URL || 'http://localhost:3000',
// };
const allowedOrigins = [
  "http://localhost:3001",
  "http://localhost:3000",
  process.env.BASE_URL,
].filter(Boolean);

const corsOptions = {
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error("No permitido por CORS"));
  },
  credentials: true,
};
//  app.get('/health',(req, res)=>{
//   res.status(200)on({success:true, data:{status:'ok'}, error:null})
// })
const app = express();
const PORT = 3000;
mongoose
  .connect("mongodb://localhost:27017/aroundb")
  .then(() => console.log("Conectado a MongoDB"))
  .catch((err) => console.error("Error al conectar:", err));
app.use(express.json());
app.use(activityLogger);
app.use(cors(corsOptions));
app.post("/v1/signin", login);
app.post("/v1/signup", createUser);
app.use(auth);
app.use("/v1/cards", cards);
app.use("/v1/users", usuarios);

app.use((req, res) => {
  res.status(404).send({ message: "Recurso solicitado no encontrado" });
});
app.use(activityLoggerError);
app.use(errorHandler);
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto http://localhost:${PORT}`);
});
