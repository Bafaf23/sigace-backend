import {
  createGrade,
  getGradeStudents,
  geGradeActivity,
} from "../controllers/grade.controller.js";
import {
  verificarAutenticacion,
  permitirRoles,
} from "../middlewares/auth.middleware.js";
import { Router } from "express";

const router = Router();

router.put(
  "/",
  verificarAutenticacion,
  permitirRoles("profesor", "administrador"),
  createGrade,
);

router.get(
  "/:id_load_academic/activity",
  verificarAutenticacion,
  permitirRoles(
    "profesor",
    "administrador",
    "estudiante",
    "director",
    "gestion",
  ),
  geGradeActivity,
);

router.get(
  "/:id_load_academic",
  verificarAutenticacion,
  permitirRoles(
    "profesor",
    "administrador",
    "estudiante",
    "director",
    "gestion",
  ),
  getGradeStudents,
);
export default router;
