import { prisma } from "../lib/prisma.js";
import { tuitionNumber } from "../utils/tuitionNumber.js";

/**
 * @class Student
 * @description Modelo de estudiante
 * @param {number} id - ID del estudiante
 * @param {number} id_user - ID del usuario
 * @param {string} SIG - SIG del estudiante
 * @param {number} representative_id - ID del representante
 * @param {string} tuition_number - Número de matrícula
 * @param {number} year_id - ID del año
 * @param {number} session_id - ID de la sesión
 * @param {string} allergies - Alergias del estudiante
 * @param {string} medical_condition - Condición médica del estudiante
 * @param {number} weight - Peso del estudiante
 * @param {number} height - Altura del estudiante
 * @param {string} shirt_size - Talla de camisa del estudiante
 * @param {string} pants_size - Talla de pantalón del estudiante
 * @param {string} shoe_size - Talla de zapato del estudiante
 * @param {string} status - Estado del estudiante
 * @param {string} created_at - Fecha de creación del estudiante
 * @param {string} updated_at - Fecha de actualización del estudiante
 * @param {string} gender - Género del estudiante
 */
export class Students {
  constructor(
    id,
    id_user,
    gender,
    SIG,
    representative_id,
    tuition_number,
    year_id,
    id_section,
    id_period,
    allergies,
    medical_condition,
    weight,
    height,
    shirt_size,
    pants_size,
    shoe_size,
    condition,
    created_at,
    updated_at,
  ) {
    this.id = id;
    this.gender = gender;
    this.id_user = id_user;
    this.SIG = SIG;
    this.representative_id = representative_id;
    this.tuition_number = tuition_number;
    this.year_id = year_id;
    this.id_section = id_section;
    this.id_period = id_period;
    this.allergies = allergies;
    this.medical_condition = medical_condition;
    this.weight = weight;
    this.height = height;
    this.shirt_size = shirt_size;
    this.pants_size = pants_size;
    this.shoe_size = shoe_size;
    this.condition = condition;
    this.created_at = created_at;
    this.updated_at = updated_at;
  }

  /**
   ** Obtiene a todos los estudiantes matriculados en un periodo específico, sin importar si ya tienen año o sección  asignados en su matrícula.
   *
   * @param {object} param
   * @param {string} param.SIG - código único del colegio
   * @param {number} param.id_period - id del período académico
   * @returns {Promise<Array<object>>}
   */
  static async getAllStudents({ SIG, id_period, page, limit, tuitionNumber }) {
    try {
      const where = tuitionNumber
        ? { SIG: SIG, tuition_number: tuitionNumber }
        : SIG
          ? { SIG: SIG }
          : {};
      const [studnets, count] = await Promise.all([
        prisma.student.findMany({
          where,
          skip: (page - 1) * limit,
          take: limit,
          orderBy: {
            user: {
              last_name: "asc",
            },
          },
          include: {
            user: {
              select: {
                id: true,
                id_card: true,
                name: true,
                last_name: true,
                email: true,
                phone: true,
                is_active: true,
              },
            },
            representative: {
              select: {
                id: true,
                document: true,
                name: true,
                last_name: true,
                relationship: true,
                phone: true,
              },
            },
            school: {
              select: {
                SIG: true,
                school_name: true,
              },
            },

            enrollments: {
              where: id_period ? { id_period: Number(id_period) } : undefined,
              select: {
                id: true,
                status: true,
                id_period: true,
                section: {
                  select: {
                    id: true,
                    name: true,
                  },
                },
                year: {
                  select: {
                    id: true,
                    name: true,
                  },
                },
              },
            },
          },
        }),

        prisma.student.count({
          where,
        }),
      ]);

      const studentsPro = studnets.map((studnet) => {
        return {
          id: studnet.id,
          tuition_number: studnet.tuition_number,
          condition: studnet.condition,
          user: {
            id: studnet.id_user,
            id_card: studnet.user.id_card,
            name: studnet.user.name,
            last_name: studnet.user.last_name,
          },
          enrollment: studnet.enrollments.find((item) => ({
            id: item.id,
            status: item.status,
            id_period: item.id_period,
            section: {
              name: item.section.name,
            },
            year: {
              name: item.year.name,
            },
          })),
        };
      });

      return { students: studentsPro, count: count };
    } catch (error) {
      console.error("❌ Error al obtener los estudiantes:", error);
      throw error;
    }
  }

  /**
   * Crea un nuevo registro de un estudiante junto con su usuario correspondiente
   * y lo conecta con su colegio y representante.
   *
   * @param {object} param
   * @param {object} param.student - Datos académicos y antropométricos del estudiante
   * @param {object} param.representative - Datos o ID del representante legal
   * @param {object} param.user - Datos de la cuenta del usuario
   */
  /*  static async createStudent({
    student = {},
    representative = {},
    user = {},
  } = {}) {
    try {
      return await prisma.student.create({
        data: {
          gender: student.gender ?? null,
          tuition_number: student.tuition_number,
          allergies: student.allergies ?? null,
          medical_condition: student.medical_condition ?? null,
          weight: student.weight ? Number(student.weight) : null,
          height: student.height ? Number(student.height) : null,
          shirt_size: student.shirt_size ?? null,
          pants_size: student.pants_size ?? null,
          shoe_size: student.shoe_size ?? null,
          condition: student.condition,
          birth_date: student.birth_date,

          school: {
            connect: { SIG: student.SIG },
          },
          representative: {
            connectOrCreate: {
              where: { document: representative.document },
              create: {
                document: representative.document,
                name: representative.name,
                last_name: representative.last_name,
                phone: representative.phone ?? null,
                relationship: representative.relationship ?? null,
                repEmail: representative.repEmail ?? null,
              },
            },
          },
          user: {
            create: {
              id_card: user.document || user.id_card,
              name: user.name,
              last_name: user.last_name,
              email: user.email ?? null,
              pass: user.pass,
              phone: user.phone ?? null,
              role_id: Number(user.role_id || 4),
            },
          },
        },
        include: {
          user: {
            select: {
              id: true,
              id_card: true,
              name: true,
              last_name: true,
              email: true,
            },
          },
          representative: true,
        },
      });
    } catch (error) {
      console.error("❌ Error al crear estudiante con Prisma:", error);
      throw error;
    }
  }
 */

  /**
   * @description Actualiza un estudiante por su ID
   * @param {string} id
   * @param {Object} student
   * @returns {boolean}
   */
  static async updateStudent(id, student) {
    try {
      const [result] = await pool.query(
        "UPDATE students SET gender = ?, birth_date = ?, height = ?, allergies = ?, medical_condition = ?, weight = ?, shirt_size = ?, pants_size = ?, shoe_size = ? WHERE id = ?",
        [
          student.gender,
          student.birth_date,
          student.height,
          student.allergies,
          student.medical_condition,
          student.weight,
          student.shirt_size,
          student.pants_size,
          student.shoe_size,
          id,
        ],
      );
      return result.affectedRows > 0;
    } catch (error) {
      console.error("Error al actualizar el estudiante:", error);
      throw error;
    }
  }
  /**
   * Obtiene los estudiantes no matriculados
   * @param {object} params - Objecto con los parámetros
   * @param {number} params.id_period - ID del periodo
   * @param {string} params.SIG - SIG de la escuela
   * @returns {Array<object>} - Array de estudiantes no matriculados
   */
  static async notEnrolled({ id_period, SIG }) {
    try {
      return await prisma.student.findMany({
        where: {
          SIG: SIG,
          enrollments: {
            none: {
              id_period: Number(id_period),
            },
          },
        },
        select: {
          id: true,
          user: {
            select: {
              name: true,
              last_name: true,
              id_card: true,
            },
          },
        },
      });
    } catch (error) {
      console.error("Error al obtener los estudiantes no matriculados:", error);
      throw error;
    }
  }

  /**
   * Busca a un estudiante por su id o numero de matricula
   * @param {object} params - Objecto con los parámetros
   * @param {string} params.tuitionNumber - numero de matricula del estudiante
   * @param {number} params.id - id del estudiante
   * @return {object|null} - info del estudiante o null si no existe
   */
  static async byID(params = {}) {
    const { id, tuitionNumber } = params ?? {};
    let whereClause;
    if (tuitionNumber) {
      whereClause = { tuition_number: tuitionNumber };
    } else {
      const studentId = Number(id);
      if (!Number.isSafeInteger(studentId) || studentId <= 0) {
        return null;
      }
      whereClause = { id: studentId };
    }

    try {
      return await prisma.student.findFirst({
        where: whereClause,

        include: {
          user: {
            select: {
              id: true,
              id_card: true,
              name: true,
              last_name: true,
              email: true,
              phone: true,
              role: {
                select: {
                  name: true,
                },
              },
            },
          },
          representative: true,
          school: {
            select: {
              SIG: true,
              school_name: true,
            },
          },
          enrollments: {
            select: {
              id: true,
              period: {
                select: {
                  id: true,
                  name: true,
                  is_active: true,
                },
              },
              section: {
                select: {
                  name: true,
                },
              },
              year: {
                select: {
                  name: true,
                },
              },
            },
          },
        },
      });
    } catch (error) {
      console.log(`Error en getStudentByID: ${error}`);
      return null;
    }
  }

  /**
   * Busca a un estudiante por su id de usuario
   * @param {number} id - id del usurio
   * @return {object|null} - info del estudiante o null si no existe
   */
  static async byIdUser(id) {
    try {
      return await prisma.users.findFirst({
        where: {
          id: Number(id),
        },
        include: {
          student_profile: {
            select: {
              id: true,
            },
          },
        },
      });
    } catch (error) {
      console.log(`Error en getStudentByID: ${error}`);
      return null;
    }
  }

  /**
   ** Recupera todo el récord académico del estudiante y lo agrupa por períodos lectivos, calculando la nota acumulativa   * por lapso en base al plan de evaluación real de su sección.
   * @param {number} id_student - ID del estudiante
   * @param {number} id_period - ID del periodo
   * @returns {object}
   */
  static async record(id_student, id_period) {
    try {
    } catch (error) {
      console.error("❌ Error en modelo Students.getRecordStudent:", error);
      throw error;
    }
  }

  /**
   * Recupera a todos los estudiantes que están preinscritos en un período pero no tienen sección asignada.
   * @param {string} SIG - Código del colegio
   * @param {number} id_period - ID del período lectivo
   * @returns {Promise<Array<object>>} - Lista de estudiantes
   */
  static async preInscription(SIG, id_period) {
    try {
      return await prisma.student.findMany({
        where: {
          SIG: SIG,
          OR: [
            {
              enrollments: {
                some: {
                  id_period: id_period,
                  id_section: null,
                },
              },
            },
            // Caso B: Está registrado en el plantel pero NO tiene inscripción en este período
            {
              enrollments: {
                none: {
                  id_period: id_period,
                },
              },
            },
          ],
        },
        select: {
          id: true,
          tuition_number: true,
          user: {
            select: {
              id_card: true,
              name: true,
              last_name: true,
            },
          },
          enrollments: {
            where: {
              id_period: Number(id_period),
            },
            select: {
              id: true,
              status: true,
              year: {
                select: {
                  name: true,
                },
              },
            },
          },
        },
      });
    } catch (error) {
      console.error("❌ Error en Students.getPreinscription:", error);
      throw error;
    }
  }

  /**
   * Obtiene las asignaturas pendientes de un estudiante
   * @param {string} tuitionNumber
   * @return {Array<object>}
   */
  static async pendingSubject(tuitionNumber) {
    try {
      return await prisma.pending_subject.findMany({
        where: { tuition_number: tuitionNumber },
      });
    } catch (error) {
      throw error;
    }
  }

  /**
   ** Obtiene las notas de un estudiante por perido academico, armando un objeto de datos por momento academico, asignatura
   * evaluacion, calificacion
   * @param {Object} param0
   * @param {number} param0.tuitionNumber
   * @param {string} param0.SIG
   * @param {number} param0.idPeriod
   */
  static async grade({ SIG, tuitionNumber, idPeriod }) {
    const rows = await prisma.grade.findMany({
      where: {
        tuition_number: tuitionNumber,
        evaluation: {
          evaluation_plan: {
            lapse: {
              period: {
                id: Number(idPeriod),
              },
            },
          },
        },
      },
      include: {
        evaluation: {
          select: {
            referent_teorical: true,
            id_evaluation_plan: true,
            activity: true,
            technical: true,
            instrument: true,
            porcentage: true,
            evaluation_plan: {
              select: {
                load_academic: {
                  select: {
                    subject: {
                      select: {
                        code_subject: true,
                        name: true,
                        abbreviation: true,
                      },
                    },
                  },
                },
                lapse: {
                  select: {
                    id: true,
                    is_active: true,
                    period: {
                      select: {
                        name: true,
                        id: true,
                      },
                    },
                    name: true,
                  },
                },
              },
            },
          },
        },
      },
    });

    const lapseInfoMap = {};

    const gradesByLapse = rows.reduce((acc, row) => {
      const lapsesName = row.evaluation?.evaluation_plan?.lapse?.name;
      const subject = row.evaluation?.evaluation_plan?.load_academic?.subject;

      const lapseObj = row.evaluation?.evaluation_plan?.lapse;
      const isActive = row.evaluation?.evaluation_plan?.lapse.is_active;

      if (!lapseInfoMap[lapsesName]) {
        lapseInfoMap[lapsesName] = lapseObj?.is_active ?? false;
      }

      if (!acc[lapsesName]) {
        acc[lapsesName] = [];
      }

      let subjectItem = acc[lapsesName].find(
        (item) => item.code_subject === subject.code_subject,
      );

      if (!subjectItem) {
        subjectItem = {
          code_subject: subject.code_subject,
          abbreviation: subject.abbreviation,
          name: subject.name,
          evaluations: [],
        };
        acc[lapsesName].push(subjectItem);
      }

      subjectItem.evaluations.push({
        id: row.id_evaluation,
        grade: row.grade ? row.grade.toNumber() : 0,
        activity: row.evaluation.activity,
        referent_teorical: row.evaluation.referent_teorical,
        instrument: row.evaluation.instrument,
        porcentage: row.evaluation.porcentage
          ? Number(row.evaluation.porcentage)
          : row.evaluation.porcentage,
        created_at: new Date(row.created_at),
        updated_at: new Date(row.updated_at),
      });

      return acc;
    }, {});

    const lapseArray = Object.entries(gradesByLapse).map(
      ([lapse_name, subjects]) => {
        const processedSubjects = subjects.map((subj) => {
          const evaluationsList = subj?.evaluations || [];

          const evaluatedItems = evaluationsList.filter(
            (e) => e && e.grade !== null && e.grade !== undefined,
          );

          const totalPercentage = evaluatedItems.reduce(
            (acc, curr) => acc + (curr.porcentage || 0),
            0,
          );

          const weightedGrade = evaluatedItems.reduce((acc, curr) => {
            return acc + (curr.grade || 0) * ((curr.porcentage || 0) / 100);
          }, 0);

          const finalSubjectScore = Math.round(weightedGrade);

          return {
            code_subject: subj?.code_subject || "",
            name: subj?.name || "",
            abbreviation: subj?.abbreviation || "",
            score: finalSubjectScore,
            exact_score: Number(weightedGrade.toFixed(2)),
            evaluated_percentage: totalPercentage,
            is_completed: totalPercentage === 100,
            evaluations: evaluationsList,
          };
        });

        return {
          lapse_name,
          subjects: processedSubjects,
          is_active: lapseInfoMap[lapse_name] ?? false,
        };
      },
    );

    return lapseArray;
  }

  /**
   * Cuenta a todos los estudiantes registrados
   * @param {string} SIG
   * @returns {number}
   */
  static async count(SIG) {
    return await prisma.student.count({
      where: {
        SIG: SIG,
      },
    });
  }

  /**
   * Cuenta a todos los estudiantes por genero
   * @param {string} SIG
   * @returns {number}
   */
  static async countGender(SIG) {
    const enrollments = await prisma.enrollment.findMany({
      where: {
        id_period: { not: null },
        student: {
          is: { SIG },
        },
      },
      include: {
        period: {
          select: {
            name: true,
          },
        },
        student: {
          select: {
            gender: true,
          },
        },
      },
    });

    const studentPeriod = enrollments.reduce((acc, enrollment) => {
      const periodId = enrollment.id_period;
      const periodName = enrollment.period?.name;

      if (periodId === null || !periodName) {
        return acc;
      }

      if (!acc[periodId]) {
        acc[periodId] = {
          period: periodName,
          name: "Estudiantes",
          male: 0,
          female: 0,
        };
      }

      if (enrollment.student.gender === "M") {
        acc[periodId].male++;
      } else if (enrollment.student.gender === "F") {
        acc[periodId].female++;
      }

      return acc;
    }, []);

    return Object.values(studentPeriod);
  }

  static async enrollmentPA(SIG) {
    const enrollment = await prisma.enrollment.findMany({
      where: {
        id_period: { not: null },
        student: {
          is: { SIG },
        },
      },
      include: {
        period: {
          select: {
            name: true,
            id: true,
          },
        },
      },
    });

    const enrollmentPerid = enrollment.reduce((acc, enrollment) => {
      const idPeriod = enrollment.id_period;
      const namePeriod = enrollment.period.name;

      if (idPeriod === null || !namePeriod) return acc;

      if (!acc[idPeriod]) {
        acc[idPeriod] = {
          period: namePeriod,
          name: "Estudiantes",
          aplazados: 0,
          aprobados: 0,
          reprobados: 0,
        };
      }

      if (enrollment.status == "aprobado") {
        acc[idPeriod].aprobados++;
      } else if (enrollment.status == "reprobado") {
        acc[idPeriod].reprobados++;
      } else if (enrollment.status == "materia pendiente") {
        acc[idPeriod].aplazados++;
      }
      return acc;
    }, []);

    return enrollmentPerid;
  }
}
