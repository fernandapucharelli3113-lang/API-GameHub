import { Router } from "express";
import * as jogadorController from "../controllers/jogadorcontroller.js";
import { validarId } from "../middlewares/validarId.js";

const router = Router();

router.get("/", jogadorController.listar);
router.get("/:id", validarId, jogadorController.buscarPorId);
router.post("/", jogadorController.criar);
router.put("/:id", validarId, jogadorController.atualizar);
router.delete("/:id", validarId, jogadorController.deletar);

export default router;