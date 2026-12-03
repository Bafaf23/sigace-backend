import { Academic_periods } from "../models/Academin_period.model.js";
import { Enrollments } from "../models/Enrollments.model.js";
import logger from "../utils/logger.js";

/**
 * Inserta un registro en la tabla enrollment
 *
 * @async
 * @function createEnrollment
 * @param {import("express").Request} req - Objeto de solicitud de Express.
 * @param {import("express").Response} res - Objeto de respuesta de Express.
 * @returns {Promise<import("express").Response>} Respuesta HTTP en formato JSON con la lista de escuelas.
 */
export const createEnrollment = async (req, res) => {
  const { id_student, id_period, id_section, status, id_year } = req.body;

  if (!id_student || !id_period || !id_section || !status || !id_year) {
    logger.info("Parámetros de inscripción incompletos.");
    return res.status(400).json({
      success: false,
      code: "INCOMPLETE_ENROLLMENT_DATA",
      message:
        "No se pudo procesar la matrícula: El alumno, período, sección y estado son obligatorios.",
    });
  }
  try {
    const enrollmentData = {
      id_student,
      id_period,
      id_section,
      status,
      id_year,
    };
    logger.info(
      `🔄 Asignando estudiante [${id_student}] a la sección [${id_section}]...`,
    );

    const result = await Enrollments.createEnrollment(enrollmentData);

    if (!result) {
      logger.info("Error al procesar la inscripcion", { resurlt });
      return res.status(400).json({
        success: false,
        code: "ENROLLMENT_FAILED",
        message:
          "No se pudo procesar la inscripción. Verifique que el alumno no esté ya matriculado en este ciclo.",
      });
    }

    logger.info("Exito, inscripcion formalizada.");
    return res.status(201).json({
      success: true,
      code: "ENROLLMENT_CREATED",
      message:
        "El estudiante ha sido inscrito y asignado a su sección de forma exitosa.",
    });
  } catch (error) {
    console.error("❌ Error crítico en createEnrollment:", error);
    return res.status(500).json({
      success: false,
      code: "CREATE_ENROLLMENT_INTERNAL_ERROR",
      message:
        "Fallo de infraestructura al asentar el registro de matrícula en el sistema.",
      error: error.message,
    });
  }
};

/**
 * Obtiene a todos los estiantes listo para ser promovidos
 *
 * @async
 * @function createEnrollment
 * @param {import("express").Request} req - Objeto de solicitud de Express.
 * @param {import("express").Response} res - Objeto de respuesta de Express.
 * @returns {Promise<import("express").Response>} Respuesta HTTP en formato JSON con la lista de escuelas.
 */
export const getApprovedStudents = async (req, res) => {
  try {
    console.log(
      "🔍 [SIGACE API]: Consultando estudiantes aptos para promoción de nivel...",
    );
    const { id_period } = req.query;

    if (!id_period) {
      return res.status(400).json({
        success: false,
        code: "MISSING_PERIOD_ID",
        message:
          "El identificador del período académico es requerido para filtrar los aprobados.",
      });
    }

    console.log(
      `🔄 [SIGACE API]: Analizando rendimiento acumulado para el Período ID: ${id_period}`,
    );
    const studentApproved =
      await Enrollments.getApprovedForPromotion(id_period);
    if (!studentApproved || studentApproved.length === 0) {
      return res.status(200).json({
        success: true,
        code: "NO_APPROVED_STUDENTS_FOUND",
        message:
          "No se registran estudiantes aprobados listos para promoción en el período seleccionado.",
        data: [],
      });
    }

    return res.status(200).json({
      success: true,
      code: "APPROVED_STUDENTS_FETCHED",
      message:
        "Listado de estudiantes aprobados consolidado para el proceso de promoción.",
      data: studentApproved,
    });
  } catch (error) {
    console.error("❌ Error en getApprovedStudents:", error);
    return res.status(500).json({
      success: false,
      code: "GET_APPROVED_INTERNAL_ERROR",
      message:
        "Contratiempo interno en el servidor al intentar auditar los estudiantes promovidos.",
      error: error.message,
    });
  }
};

/**
 * *Realiza el calculo de las actividades para determinar que estudiante cumple con el minimo aprobatorio para ser promovido al año superior si existe uno.
 * *Tambien si el estudiante tiene materia pendiente las registra.
 *
 * @async
 * @function createEnrollment
 * @param {import("express").Request} req - Objeto de solicitud de Express.
 * @param {import("express").Response} res - Objeto de respuesta de Express.
 * @returns {Promise<import("express").Response>} Respuesta HTTP en formato JSON con la lista de escuelas.
 */
export const academicClosure = async (req, res) => {
  const idPeriod = req.user.id_period;

  if (!idPeriod) {
    return res.status(400).json({
      success: false,
      message:
        "El ID del período académico actual es obligatorio para procesar el cierre.",
    });
  }

  try {
    const proccessed = await Enrollments.processStartStates(idPeriod);

    if (proccessed === false) {
      return res.status(200).json({
        success: false,
        message:
          "No se encontraron estudiantes en estatus 'Activo' para procesar en este período.",
      });
    }

    return res.status(200).json({
      success: true,
      message:
        "¡Cierre académico completado con éxito! Los estudiantes elegibles han sido promovidos y las materias pendientes fueron registradas.",
    });
  } catch (error) {
    console.error("❌ Error en el controlador processStartStates:", error);

    return res.status(500).json({
      success: false,
      message:
        "Fallo crítico en el servidor al intentar procesar las promociones masivas.",
      error: error.message,
    });
  }
};

/**
 * ==========================================================================
 * 4. ACTUALIZA UNA INSCRIPCIÓN / MATRÍCULA
 * ==========================================================================
 */
export const updatePreInscrip = async (req, res) => {
  try {
    console.log(
      "⚠️ [SIGACE API]: Iniciando proceso de pos matriculación estudiantil...",
    );

    const { id_student, id_section, id_period } = req.body;

    if (!id_student || !id_section || !id_period) {
      console.log("❌ [SIGACE API]: Parámetros de inscripción incompletos.");
      return res.status(400).json({
        success: false,
        code: "INCOMPLETE_ENROLLMENT_DATA",
        message:
          "No se pudo procesar la matrícula: El alumno, período, sección y estado son obligatorios.",
      });
    }

    const enrollmentData = { id_student, id_section, id_period };
    console.log(
      `🔄 [SIGACE API]: Asignando estudiante [${id_student}] a la sección [${id_section}]... ${id_period}`,
    );

    const result = await Enrollments.UpdatePreInscrip(
      id_student,
      id_section,
      id_period,
    );
    if (result === true) {
      console.log(
        "✅ [SIGACE API]: Matrícula formalizada en la base de datos.",
      );
      return res.status(201).json({
        success: true,
        code: "ENROLLMENT_CREATED",
        message:
          "El estudiante ha sido inscrito y asignado a su sección de forma exitosa.",
      });
    }

    return res.status(400).json({
      success: false,
      code: "ENROLLMENT_FAILED",
      message:
        "No se pudo procesar la inscripción. Verifique que el alumno no esté ya matriculado en este ciclo.",
    });
  } catch (error) {
    console.error("❌ Error crítico en createEnrollment:", error);
    return res.status(500).json({
      success: false,
      code: "CREATE_ENROLLMENT_INTERNAL_ERROR",
      message:
        "Fallo de infraestructura al asentar el registro de matrícula en el sistema.",
      error: error.message,
    });
  }
};

/**
 * Obtiene todos los peridos en los que acurdaso un estudiante desde su incripsion.
 *
 * @async
 * @function periodStudent
 * @param {import("express").Request} req - Objeto de solicitud de Express.
 * @param {import("express").Response} res - Objeto de respuesta de Express.
 * @returns {Promise<import("express").Response>} Respuesta HTTP en formato JSON con la lista de escuelas.
 */
export const periodStudent = async (req, res) => {
  try {
    const { tuitionNumber } = req.params;

    if (!tuitionNumber) {
      logger.error("El número de matrícula del estudiante es requerido");
      return res.status(400).json({
        success: false,
        code: "MISSING_STUDENT_ID",
        message:
          "El identificador único del estudiante es estrictamente requerido.",
      });
    }

    logger.info("Obteniando los peridos academicos de un estudiante...");
    const periods = await Enrollments.periodEnrollmentStudent(tuitionNumber);

    if (!periods || periods.length === 0) {
      logger.error("Ocurrio un error en los periodos");
      return res.status(404).json({
        success: false,
        code: "STUDENT_MATRICULA_NOT_FOUND",
        message:
          "El estudiante seleccionado no posee trazas de inscripción en ningún año escolar registrado.",
      });
    }

    return res.status(200).json({
      success: true,
      code: "STUDENT_PERIODS_FETCHED",
      message: "Historial de inscripción escolar recuperado con éxito.",
      data: periods,
    });
  } catch (error) {
    console.error("❌ Error crítico en periodStudent:", error);
    return res.status(500).json({
      success: false,
      code: "STUDENT_PERIODS_INTERNAL_ERROR",
      message:
        "Inconsistencia interna al intentar estructurar el expediente cronológico del alumno.",
      error: error.message,
    });
  }
};
