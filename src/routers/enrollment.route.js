import {
  createEnrollment,
  getApprovedStudents,
  academicClosure,
  updatePreInscrip,
  periodStudent,
} from "../controllers/enrollments.controller.js";
import {
  verificarAutenticacion,
  permitirRoles,
} from "../middlewares/auth.middleware.js";
import { Router } from "express";

const router = Router();

router.post(
  "/",
  verificarAutenticacion,
  permitirRoles("administrador"),
  createEnrollment,
);
router.get(
  "/",
  verificarAutenticacion,
  permitirRoles("administrador", "gestion", "director", "subdirector"),
  getApprovedStudents,
);

router.post(
  "/",
  verificarAutenticacion,
  permitirRoles("administrador", "gestion", "director", "subdirector"),
  academicClosure,
);

router.post(
  "/updateInscrip",
  verificarAutenticacion,
  permitirRoles("administrador"),
  updatePreInscrip,
);

router.get(
  "/:tuitionNumber/enrollments",
  verificarAutenticacion,
  permitirRoles("administrador", "estudiante"),
  periodStudent,
);

export default router;
