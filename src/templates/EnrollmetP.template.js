/**
 * Planilla de inscripción con Logo de la Escuela como Marca de Agua
 * @param {object} student - Información del estudiante
 * @param {object} school - Información del colegio donde se inscribe
 * @param {string} logoSchool - URL pública o base64 del logo del colegio
 * @returns {string}
 */
export const enrollmentP = (student, school, logoSchool) => {
  return `
<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <script src="https://kit.fontawesome.com/a74559d35e.js" crossorigin="anonymous"></script>
    <title>Planilla de Inscripción - SIGCE</title>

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
    <div class="relative bg-white min-h-[11in] px-10 pt-6 pb-6 overflow-hidden flex flex-col justify-between select-none">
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
          <header class="flex justify-between items-center mb-6 mt-2 pb-4 border-b border-slate-200/80 gap-4">
            <div class="flex items-center gap-4 flex-1 min-w-0">
              <div class="w-22 h-22 shrink-0 flex justify-center items-center overflow-hidden rounded-xl bg-slate-50 border border-slate-200/70 p-1.5 print-exact">
                ${
                  logoSchool
                    ? `<img src="${logoSchool}" alt="Logo ${school?.name || "N/A"}" class="w-full h-full object-contain" />`
                    : `<span class="text-[11px] text-[#64748B] font-semibold text-center leading-tight">Sin logo</span>`
                }
              </div>

              <div class="flex flex-col min-w-0">
                <span class="text-[12px] text-[#64748B] font-bold uppercase tracking-wider leading-tight">
                  República Bolivariana de Venezuela
                </span>
                <span class="text-[12px] text-[#64748B] font-semibold leading-tight mt-0.5">
                  Ministerio del Poder Popular para la Educación
                </span>
                <h1 class="text-xl font-extrabold text-[#0F172A] tracking-tight mt-1 uppercase leading-snug">
                  ${school?.name || "N/A"}
                </h1>
                <div class="inline-flex items-center gap-1.5 bg-[#F1F5F9] py-1 px-2.5 rounded-md mt-1.5 self-start text-[11px] text-[#475569] font-semibold print-exact">
                  <span class="w-1.5 h-1.5 rounded-full bg-cyan-500"></span>
                  <span>SIGCE • Emitida el ${new Date().toLocaleDateString("es-VE")}</span>
                </div>
              </div>
            </div>

            <div class="shrink-0 text-right border-l-2 border-cyan-500 pl-4 py-1">
              <p class="text-[11px] font-bold tracking-widest text-[#64748B] uppercase">Planilla de</p>
              <p class="text-lg font-black text-cyan-600 tracking-wide leading-tight">INSCRIPCIÓN</p>
              <p class="text-xs font-extrabold text-[#1E293B] mt-1 tracking-wider bg-slate-100 px-2 py-0.5 rounded inline-block print-exact">
                ${school?.SIG || "SIG0000"}-${student?.id || "0"}
              </p>
            </div>
          </header>

          <!-- Contenido principal -->
          <main class="grid grid-cols-2 gap-6">
            <!-- Información del estudiante -->
            <section class="col-span-2 min-w-0">
              <div class="bg-slate-100/90 p-5 rounded-2xl border border-slate-200/90 space-y-4 overflow-hidden print-exact">
                <!-- Título -->
                <div class="flex flex-wrap justify-between items-center gap-2 pb-2.5 border-b border-slate-200/80">
                  <div class="flex items-center gap-2.5 min-w-0">
                    <span class="w-7 h-7 rounded-lg bg-white border border-slate-200/80 text-cyan-600 flex items-center justify-center shrink-0 text-xs print-exact">
                      <i class="fa-solid fa-graduation-cap"></i>
                    </span>
                    <h2 class="text-sm font-extrabold text-[#0F172A] uppercase tracking-wider">
                      Información del Estudiante
                    </h2>
                  </div>

                  <div class="bg-white border border-slate-200/80 px-3 py-1 rounded-lg print-exact shrink-0">
                    <span class="text-[11px] font-bold uppercase text-[#64748B] mr-1">Nº Matrícula:</span>
                    <span class="text-xs font-extrabold text-[#0F172A]">${student?.tuition_number || "N/A"}</span>
                  </div>
                </div>

                <!-- Datos -->
                <div class="grid grid-cols-5 gap-x-5 gap-y-3">
                  <div class="min-w-0 col-span-2">
                    <label class="text-[10.5px] font-bold uppercase text-[#64748B] block tracking-wider">Nombres y Apellidos</label>
                    <div class="text-[13px] text-[#0F172A] pt-0.5 uppercase font-bold tracking-wide break-words leading-snug">
                      ${student?.user?.name || ""} ${student?.user?.last_name || ""}
                    </div>
                  </div>

                  <div class="min-w-0">
                    <label class="text-[10.5px] font-bold uppercase text-[#64748B] block tracking-wider">Cédula</label>
                    <div class="text-[13px] text-[#0F172A] pt-0.5 uppercase font-bold tracking-wide break-words leading-snug">
                      ${student?.user?.id_card || "N/A"}
                    </div>
                  </div>

                  <div class="min-w-0">
                    <label class="text-[10.5px] font-bold uppercase text-[#64748B] block tracking-wider">Sexo</label>
                    <div class="text-[13px] text-[#0F172A] pt-0.5 uppercase font-bold tracking-wide leading-snug">
                      ${student?.gender || "N/A"}
                    </div>
                  </div>

                  <div class="min-w-0">
                    <label class="text-[10.5px] font-bold uppercase text-[#64748B] block tracking-wider">Nacimiento</label>
                    <div class="text-[13px] text-[#0F172A] pt-0.5 uppercase font-bold tracking-wide leading-snug">
                      ${student?.birth_date ? new Date(student.birth_date).toLocaleDateString("es-VE") : "N/A"}
                    </div>
                  </div>

                  <div class="min-w-0">
                    <label class="text-[10.5px] font-bold uppercase text-[#64748B] block tracking-wider">Teléfono</label>
                    <div class="text-[13px] text-[#0F172A] pt-0.5 font-bold break-words leading-snug">
                      ${student?.user?.phone || "N/A"}
                    </div>
                  </div>

                  <div class="min-w-0 col-span-2">
                    <label class="text-[10.5px] font-bold uppercase text-[#64748B] block tracking-wider">Correo Electrónico</label>
                    <div class="text-[13px] text-[#0F172A] pt-0.5 font-bold lowercase break-all leading-snug">
                      ${student?.user?.email || "N/A"}
                    </div>
                  </div>

                  <div class="min-w-0">
                    <label class="text-[10.5px] font-bold uppercase text-[#64748B] block tracking-wider">Condición</label>
                    <div class="text-[13px] text-[#0F172A] pt-0.5 font-bold uppercase break-words leading-snug">
                      ${student?.condition || "X00BD"}
                    </div>
                  </div>

                  <div class="min-w-0">
                    <label class="text-[10.5px] font-bold uppercase text-[#64748B] block tracking-wider">Inscrito el</label>
                    <div class="text-[13px] uppercase text-[#0F172A] pt-0.5 font-bold leading-snug">
                      ${student?.created_at ? new Date(student.created_at).toLocaleDateString("es-VE") : "Ver en Sistema"}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <!-- Información médica del estudiante -->
            <section class="min-w-0">
              <div class="bg-slate-100/90 rounded-2xl border border-slate-200/90 p-5 space-y-4 h-full print-exact">
                <div class="flex items-center gap-2.5 pb-2.5 border-b border-slate-200/80">
                  <span class="w-7 h-7 rounded-lg bg-white border border-slate-200/80 text-cyan-600 flex items-center justify-center shrink-0 text-xs print-exact">
                    <i class="fa-solid fa-suitcase-medical"></i>
                  </span>
                  <h2 class="text-sm font-extrabold text-[#0F172A] uppercase tracking-wider">
                    Datos Médicos
                  </h2>
                </div>

                <div class="grid grid-cols-2 gap-x-4 gap-y-3">
                  <div class="min-w-0">
                    <label class="text-[10.5px] font-bold uppercase text-[#64748B] block tracking-wider">Alergias</label>
                    <div class="text-[13px] text-[#0F172A] pt-0.5 uppercase font-bold tracking-wide break-words leading-snug">
                      ${student?.allergies || "Ninguna"}
                    </div>
                  </div>

                  <div class="min-w-0">
                    <label class="text-[10.5px] font-bold uppercase text-[#64748B] block tracking-wider">Condición Médica</label>
                    <div class="text-[13px] text-[#0F172A] pt-0.5 uppercase font-bold tracking-wide break-words leading-snug">
                      ${student?.medical_condition || "Ninguna"}
                    </div>
                  </div>

                  <div class="min-w-0">
                    <label class="text-[10.5px] font-bold uppercase text-[#64748B] block tracking-wider">Peso y Altura</label>
                    <div class="text-[13px] text-[#0F172A] pt-0.5 uppercase font-bold tracking-wide break-words leading-snug">
                      ${student?.weight ? student.weight + " kg" : "N/A"} / ${student?.height ? student.height + " cm" : "N/A"}
                    </div>
                  </div>

                  <div class="min-w-0">
                    <label class="text-[10.5px] font-bold uppercase text-[#64748B] block tracking-wider">Camisa</label>
                    <div class="text-[13px] text-[#0F172A] pt-0.5 uppercase font-bold tracking-wide break-words leading-snug">
                      ${student?.shirt_size || "N/A"}
                    </div>
                  </div>

                  <div class="min-w-0">
                    <label class="text-[10.5px] font-bold uppercase text-[#64748B] block tracking-wider">Pantalón</label>
                    <div class="text-[13px] text-[#0F172A] pt-0.5 uppercase font-bold tracking-wide break-words leading-snug">
                      ${student?.pants_size || "N/A"}
                    </div>
                  </div>

                  <div class="min-w-0">
                    <label class="text-[10.5px] font-bold uppercase text-[#64748B] block tracking-wider">Zapatos</label>
                    <div class="text-[13px] text-[#0F172A] pt-0.5 uppercase font-bold tracking-wide break-words leading-snug">
                      ${student?.shoe_size || "N/A"}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <!-- Representante legal (Cuadrícula corregida sin colapso) -->
            <section class="min-w-0">
              <div class="bg-slate-100/90 rounded-2xl border border-slate-200/90 p-5 space-y-4 h-full print-exact">
                <div class="flex items-center gap-2.5 pb-2.5 border-b border-slate-200/80">
                  <span class="w-7 h-7 rounded-lg bg-white border border-slate-200/80 text-cyan-600 flex items-center justify-center shrink-0 text-xs print-exact">
                    <i class="fa-solid fa-user-shield"></i>
                  </span>
                  <h2 class="text-sm font-extrabold text-[#0F172A] uppercase tracking-wider">
                    Representante Legal
                  </h2>
                </div>

                <div class="grid grid-cols-2 gap-x-4 gap-y-3">
                  <div class="col-span-2 min-w-0">
                    <label class="text-[10.5px] font-bold uppercase text-[#64748B] block tracking-wider">Nombres y Apellidos</label>
                    <div class="text-[13px] text-[#0F172A] pt-0.5 uppercase font-bold tracking-wide break-words leading-snug">
                      ${student?.representative?.name || ""} ${student?.representative?.last_name || ""}
                    </div>
                  </div>

                  <div class="min-w-0">
                    <label class="text-[10.5px] font-bold uppercase text-[#64748B] block tracking-wider">Cédula</label>
                    <div class="text-[13px] text-[#0F172A] pt-0.5 uppercase font-bold tracking-wide break-words leading-snug">
                      ${student?.representative?.document || "N/A"}
                    </div>
                  </div>

                  <div class="min-w-0">
                    <label class="text-[10.5px] font-bold uppercase text-[#64748B] block tracking-wider">Parentesco</label>
                    <div class="text-[13px] text-[#0F172A] pt-0.5 uppercase font-bold tracking-wide break-words leading-snug">
                      ${student?.representative?.relationship || "N/A"}
                    </div>
                  </div>

                  <div class="min-w-0">
                    <label class="text-[10.5px] font-bold uppercase text-[#64748B] block tracking-wider">Teléfono</label>
                    <div class="text-[13px] text-[#0F172A] pt-0.5 font-bold tracking-wide break-words leading-snug">
                      ${student?.representative?.phone || "N/A"}
                    </div>
                  </div>

                  <div class="col-span-2 min-w-0">
                    <label class="text-[10.5px] font-bold uppercase text-[#64748B] block tracking-wider">Correo Electrónico</label>
                    <div class="text-[13px] text-[#0F172A] pt-0.5 font-bold lowercase break-all leading-snug">
                      ${student?.representative?.repEmail || "N/A"}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </main>
        </div>

        <!-- Firmas y pie de página -->
        <div class="mt-auto pt-6">
          <section class="mb-6">
            <div class="grid grid-cols-3 gap-8 pt-12">
              <div class="border-t-2 border-slate-300 text-center pt-2">
                <p class="text-[11px] font-extrabold text-[#0F172A] uppercase tracking-wider">Estudiante</p>
                <p class="text-[10.5px] text-[#475569] leading-tight uppercase font-bold mt-0.5">
                  ${student?.user?.name || ""} ${student?.user?.last_name || ""}
                </p>
                <p class="text-[10.5px] text-[#64748B] leading-tight mt-0.5">${student?.user?.id_card || ""}</p>
              </div>

              <div class="border-t-2 border-slate-300 text-center pt-2">
                <p class="text-[11px] font-extrabold text-[#0F172A] uppercase tracking-wider">Representante Legal</p>
                <p class="text-[10.5px] text-[#475569] leading-tight uppercase font-bold mt-0.5">
                  ${student?.representative?.name || ""} ${student?.representative?.last_name || ""}
                </p>
                <p class="text-[10.5px] text-[#64748B] leading-tight mt-0.5">${student?.representative?.document || ""}</p>
              </div>

              <div class="border-t-2 border-slate-300 text-center pt-2">
                <p class="text-[11px] font-extrabold text-[#0F172A] uppercase tracking-wider">Control de Estudios</p>
                <p class="text-[10.5px] text-cyan-700 leading-tight uppercase font-black tracking-widest mt-1">FIRMA Y SELLO</p>
              </div>
            </div>
          </section>

          <footer class="pt-3 border-t border-slate-200 flex items-center justify-between gap-4 text-[11px] text-[#64748B] print-exact">
            <div class="flex items-start gap-2.5 min-w-0">
              <span class="mt-0.5 text-cyan-600 shrink-0">
                <i class="fa-solid fa-circle-info"></i>
              </span>
              <div class="space-y-0.5 min-w-0">
                <p class="font-bold text-[#0F172A]">
                  Planilla emitida a través del sistema SIGCE
                </p>
                <p class="leading-snug">
                  Esta planilla fue generada en el sistema <span class="font-semibold text-[#334155]">SIGCE</span>. Te invitamos a utilizar la plataforma para agilizar la gestión escolar, el seguimiento estudiantil y la emisión de documentos oficiales.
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
</html>
  `;
};
