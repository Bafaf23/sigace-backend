/**
 * Constancia de Estudio con Logo de la Escuela como Marca de Agua
 * @param {object} student - Información del estudiante
 * @param {object} school - Información del colegio (incluyendo datos del director y año escolar)
 * @param {string} logoSchool - URL pública o base64 del logo del colegio
 * @returns {string}
 */
export const studyCertificateP = (student, school, logoSchool) => {
  // Formateo de fecha en español (ej: "06 de diciembre de 2026")
  const today = new Date();
  const day = today.toLocaleDateString("es-VE", { day: "2-digit" });
  const month = today.toLocaleDateString("es-VE", { month: "long" });
  const year = today.getFullYear();

  const enrollmentActive = student?.enrollments.filter(
    (enrollmet) => enrollmet.period.is_active == true,
  );

  console.log(enrollmentActive);

  // Datos dinámicos con fallbacks seguros
  const director = school?.usersByRole?.director?.[0];

  const directorName = director
    ? `${director.name} ${director.last_name}`
    : "[Nombre y Apellido del Director]";

  const directorId =
    school?.usersByRole?.director[0].id_card || "[V-XX.XXX.XXX]";
  const directorRole = school?.usersByRole?.director[0].role.name
    ? "Director(a) Encargado(a)"
    : "Director(a)";

  const studentFullName =
    `${student?.user?.name || ""} ${student?.user?.last_name}`.trim() ||
    "[Nombres y Apellidos del Estudiante]";
  const studentId = student?.user?.id_card || "[V-XX.XXX.XXX]";
  const schoolYear = school?.academic_period.name || "[202X–202X]";
  const grade =
    enrollmentActive[0].year.name || "[1er / 2do / 3er / 4to / 5to] año";
  const section = enrollmentActive[0].section.name || "[X]";
  const city = school?.city || "[Ciudad]";

  return `
<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <script src="https://kit.fontawesome.com/a74559d35e.js" crossorigin="anonymous"></script>
    <title>Constancia de Estudio - SIGCE</title>

    <style>
      @page {
        size: letter;
        margin: 0;
      }

      @media print {
        body {
          background-color: #ffffff;
          color: #1e293b;
        }

        .print-exact {
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
      }
    </style>
  </head>

  <body class="bg-white text-[#334155] antialiased print-exact">
    <div class="relative bg-white min-h-[11in] px-12 pt-6 pb-6 overflow-hidden flex flex-col justify-between select-none">
      <!-- Barra superior de acento -->
      <div class="absolute top-0 left-0 right-0 h-[6px] bg-linear-to-r from-cyan-600 via-cyan-500 to-teal-400 print-exact"></div>

      <!-- Logo del liceo (marca de agua) -->
      <div class="absolute inset-0 flex justify-center items-center pointer-events-none z-0 overflow-hidden">
        ${
          logoSchool
            ? `<img src="${logoSchool}" alt="Logo ${school?.name || "N/A"}" class="w-[400px] h-[400px] object-contain opacity-[0.06]" />`
            : `<span class="text-sm opacity-15 select-none font-bold tracking-widest">SIGCE</span>`
        }
      </div>

      <div class="relative z-10 flex flex-col justify-between flex-1">
        <div>
          <!-- Encabezado -->
          <header class="flex justify-between items-center mb-10 mt-2 pb-4 border-b border-slate-200/80 gap-4">
            <div class="flex items-center gap-4 flex-1 min-w-0">
              <div class="w-22 h-22 shrink-0 flex justify-center items-center overflow-hidden rounded-xl bg-slate-50 border border-slate-200/70 p-1.5 print-exact">
                ${
                  logoSchool
                    ? `<img src="${logoSchool}" alt="Logo ${school?.name || "N/A"}" class="w-full h-full object-contain" />`
                    : `<span class="text-[11px] text-[#64748B] font-semibold text-center leading-tight">Sin logo</span>`
                }
              </div>

              <div class="flex flex-col min-w-0">
                <span class="text-[12px] text-[#64748B] font-bold tracking-wider leading-tight">
                  República Bolivariana de Venezuela
                </span>
                <span class="text-[12px] text-[#64748B] font-semibold leading-tight mt-0.5">
                  Ministerio del Poder Popular para la Educación
                </span>
                <h1 class="text-xl font-extrabold text-[#0F172A] tracking-tight mt-1 uppercase leading-snug">
                  ${school?.name || "N/A"}
                </h1>
                <div class="flex flex-wrap items-center gap-2 mt-1.5">
                  ${
                    school?.dea_code
                      ? `<span class="bg-cyan-50 text-cyan-800 border border-cyan-200/70 py-0.5 px-2 rounded-md text-[11px] font-bold print-exact">
                          Cód. DEA: ${school.dea_code}
                        </span>`
                      : ""
                  }
                  <div class="inline-flex items-center gap-1.5 bg-[#F1F5F9] py-0.5 px-2.5 rounded-md text-[11px] text-[#475569] font-semibold print-exact">
                    <span class="w-1.5 h-1.5 rounded-full bg-cyan-500"></span>
                    <span>SIGCE • Emitida el ${today.toLocaleDateString("es-VE")}</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="shrink-0 text-right border-l-2 border-cyan-500 pl-4 py-1">
              <p class="text-[11px] font-bold tracking-widest text-[#64748B] uppercase">Constancia de</p>
              <p class="text-lg font-black text-cyan-600 tracking-wide leading-tight uppercase">Estudio</p>
              <p class="text-xs font-extrabold text-[#1E293B] mt-1 tracking-wider bg-slate-100 px-2 py-0.5 rounded inline-block print-exact">
                ${school?.SIG || "SIG0000"}-${student?.id || "0"}
              </p>
            </div>
          </header>

          <!-- Contenido principal -->
          <main class="max-w-3xl mx-auto mt-10">
               <!-- Título central del documento -->
          <div class="text-center my-8">
            <h2 class="text-2xl font-black text-[#0F172A] tracking-widest uppercase underline decoration-cyan-500 decoration-2 underline-offset-8">
              Constancia de Estudio
            </h2>
          </div>
            <article class="text-[15px] text-[#1E293B] leading-[2] text-justify space-y-6">
              <p class="indent-10">
                Quien suscribe, <strong class="font-bold text-[#0F172A] uppercase">${directorName}</strong>, 
                titular de la Cédula de Identidad N.° <strong class="font-bold text-[#0F172A]">${directorId}</strong>, 
                en su carácter de <strong class="font-bold text-[#0F172A]">${directorRole}</strong> de esta institución educativa, 
                hace constar por medio de la presente que el/la estudiante 
                <strong class="font-bold text-[#0F172A] uppercase">${studentFullName}</strong>, 
                titular de la Cédula de Identidad / Cédula Escolar N.° <strong class="font-bold text-[#0F172A]">${studentId}</strong>, 
                cursa estudios regulares en este plantel durante el Año Escolar 
                <strong class="font-bold text-[#0F172A]">${schoolYear}</strong>, en 
                <strong class="font-bold text-[#0F172A]">${grade}</strong> de Educación Media General, 
                Sección <strong class="font-bold text-[#0F172A]">"${section}"</strong>.
              </p>

              <p class="indent-10">
                Constancia que se expide a petición de la parte interesada en 
                <strong class="font-semibold text-[#0F172A]">${city}</strong>, a los 
                <strong class="font-semibold text-[#0F172A]">${day}</strong> días del mes de 
                <strong class="font-semibold text-[#0F172A]">${month}</strong> de 
                <strong class="font-semibold text-[#0F172A]">${year}</strong>.
              </p>
            </article>
          </main>
        </div>

        <!-- Firma del Director y pie de página -->
        <div class="mt-auto pt-8">
          <section class="mb-12 flex flex-col items-center justify-center">
            <p class="text-sm font-semibold text-[#334155] mb-20">Atentamente,</p>

            <div class="w-80 border-t-2 border-slate-400 text-center pt-2.5">
              <p class="text-xs font-extrabold text-[#0F172A] uppercase tracking-wider">
                ${directorName}
              </p>
              <p class="text-[11px] font-bold text-[#475569] mt-0.5">
                C.I. N.° ${directorId}
              </p>
              <p class="text-[11px] font-extrabold text-cyan-700 uppercase tracking-widest mt-0.5">
                ${directorRole}
              </p>
              <p class="text-[10px] text-[#64748B] italic mt-1">
                (Firma y Sello Húmedo del Plantel)
              </p>
            </div>
          </section>

          <footer class="pt-3 border-t border-slate-200 flex items-center justify-between gap-4 text-[11px] text-[#64748B] print-exact">
            <div class="flex items-start gap-2.5 min-w-0">
              <span class="mt-0.5 text-cyan-600 shrink-0">
                <i class="fa-solid fa-circle-info"></i>
              </span>
              <div class="space-y-0.5 min-w-0">
                <p class="font-bold text-[#0F172A]">
                  Constancia emitida a través del sistema SIGCE
                </p>
                <p class="leading-snug">
                  Este documento fue generado en el sistema <span class="font-semibold text-[#334155]">SIGCE</span>. Te invitamos a utilizar la plataforma para agilizar la gestión escolar, el seguimiento estudiantil y la emisión de documentos oficiales.
                </p>
              </div>
            </div>

            <div class="shrink-0 bg-slate-100 border border-slate-200 rounded-lg px-3 py-1.5 text-right print-exact">
              <span class="block text-[10px] font-black uppercase tracking-wider text-cyan-700">SIGCE</span>
              <span class="block text-[10px] font-medium text-[#64748B]">sigace.xyz</span>
            </div>
          </footer>
        </div>
      </div>
    </div>
  </body>
</html>`;
};
