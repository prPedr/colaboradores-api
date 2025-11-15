import express from "express";
import Colaborador from "../models/Colaborador.js";

const router = express.Router();

// Criar colaborador
router.post("/", async (req, res) => {
  try {
    const colaborador = new Colaborador(req.body);
    await colaborador.save();
    res.status(201).json(colaborador);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Listar todos os colaboradores
router.get("/", async (req, res) => {
  try {
    const colaboradores = await Colaborador.find();
    res.json(colaboradores);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Buscar colaborador por ID
router.get("/:id", async (req, res) => {
  try {
    const colaborador = await Colaborador.findById(req.params.id);
    if (!colaborador) {
      return res.status(404).json({ message: "Colaborador não encontrado" });
    }
    res.json(colaborador);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Atualizar colaborador
router.put("/:id", async (req, res) => {
  try {
    const colaborador = await Colaborador.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!colaborador) {
      return res.status(404).json({ message: "Colaborador não encontrado" });
    }
    res.json(colaborador);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Deletar colaborador
router.delete("/:id", async (req, res) => {
  try {
    const colaborador = await Colaborador.findByIdAndDelete(req.params.id);
    if (!colaborador) {
      return res.status(404).json({ message: "Colaborador não encontrado" });
    }
    res.json({ message: "Colaborador removido com sucesso!" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
