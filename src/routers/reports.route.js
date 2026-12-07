import {
  sectionList,
  reportCard,
  enrollmentPrint,
  sheetNote,
  resumenFinalE,
  studentCertificate,
} from "../controllers/reports.controller.js";
import {
  verificarAutenticacion,
  permitirRoles,
} from "../middlewares/auth.middleware.js";
import { Router } from "express";

const router = Router();

router.get(
  "/:id_section/list-section",
  verificarAutenticacion,
  permitirRoles(
    "administrador",
    "profesor",
    "gestion",
    "director",
    "subdirector",
  ),
  sectionList,
);

router.get(
  "/:id_student/boleta",
  verificarAutenticacion,
  permitirRoles(
    "administrador",
    "gestion",
    "estudiante",
    "profesor",
    "director",
    "subdirector",
  ),
  reportCard,
);

router.get(
  "/:tuition_number/enrollment",
  verificarAutenticacion,
  permitirRoles("administrador", "gestion", "director", "subdirector"),
  enrollmentPrint,
);

router.get(
  "/:id_section/noteSheet",
  verificarAutenticacion,
  permitirRoles("administrador", "gestion", "director", "subdirector"),
  sheetNote,
);

router.get(
  "/:id_section/rfre",
  verificarAutenticacion,
  permitirRoles("administrador", "gestion", "director", "subdirector"),
  resumenFinalE,
);

router.get(
  "/:tuition_number/certificado-estudio",
  verificarAutenticacion,
  permitirRoles("administrador", "gestion", "director", "subdirector"),
  studentCertificate,
);
export default router;
