import {
  createSection,
  getSections,
  getStudentsBySection,
} from "../controllers/section.controller.js";
import {
  verificarAutenticacion,
  permitirRoles,
} from "../middlewares/auth.middleware.js";
import { Router } from "express";

const router = Router();

router.post(
  "/",
  verificarAutenticacion,
  permitirRoles("administrador", "gestion", "director"),
  createSection,
);

router.get(
  "/",
  verificarAutenticacion,
  permitirRoles(
    "administrador",
    "profesor",
    "estudiante",
    "director",
    "gestion",
  ),
  getSections,
);

router.get(
  "/:id_section/students",
  verificarAutenticacion,
  permitirRoles("administrador", "gestion", "profesor", "director"),
  getStudentsBySection,
);

export default router;
