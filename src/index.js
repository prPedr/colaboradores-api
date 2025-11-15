import express from "express";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import colaboradorRoutes from "./routes/colaboradorRoutes.js";

dotenv.config();

const app = express();
app.use(express.json());

// Conexão com o banco
connectDB();

// Rotas
app.use("/api/colaboradores", colaboradorRoutes);

// Rota inicial
app.get("/", (req, res) => {
  res.send("🚀 API de colaboradores está rodando!");
});

// Inicia o servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Servidor rodando na porta ${PORT}`));
