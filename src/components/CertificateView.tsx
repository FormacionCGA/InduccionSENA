import { Award, ArrowLeft, CheckCircle2, Printer } from 'lucide-react';
import { SenaLogo } from './SenaLogo';
import { SenaEscudo } from './SenaEscudo';
import type { RegionalCenterSelection } from './RegionalCenterFloatingMenu';

interface CertificateViewProps {
  learnerName: string;
  documentNumber: string;
  fichaCode: string;
  programName: string;
  instructorName: string;
  scorePercent: number;
  correctCount: number;
  totalQuestions: number;
  approvalDateIso: string;
  attemptId: string;
  regionalSelection?: RegionalCenterSelection;
  onBackToResults: () => void;
}

function formatSpanishDate(isoDate: string): string {
  try {
    const date = new Date(isoDate);
    return new Intl.DateTimeFormat('es-CO', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(date);
  } catch {
    return isoDate;
  }
}

export function CertificateView({
  learnerName,
  documentNumber,
  fichaCode,
  programName,
  instructorName,
  scorePercent,
  correctCount,
  totalQuestions,
  approvalDateIso,
  attemptId,
  regionalSelection,
  onBackToResults
}: CertificateViewProps) {
  const formattedDate = formatSpanishDate(approvalDateIso);
  const regionalLabel = regionalSelection?.regional
    ? `Regional ${regionalSelection.regional.name}`
    : '[Regional SENA — Punto a completar]';
  const centerLabel = regionalSelection?.sede
    ? `${regionalSelection.sede.name} (${regionalSelection.sede.municipality})`
    : '[Centro de Formación — Punto a completar]';

  return (
    <div id="certificado-aprobacion" className="mt-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 no-print">
        <button
          type="button"
          onClick={onBackToResults}
          className="px-4 py-2 text-sm font-medium text-[#14241E] dark:text-[#EDF4F0] bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg hover:bg-[#EEF2F0] dark:hover:bg-[#1A2B24] inline-flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver al informe de evaluación
        </button>

        <button
          type="button"
          onClick={() => window.print()}
          className="px-5 py-2.5 text-sm font-semibold text-white bg-[#2B7A0B] hover:bg-[#226108] dark:bg-[#2F850C] dark:hover:bg-[#399E10] rounded-lg inline-flex items-center gap-2 cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          Imprimir o guardar certificado (PDF)
        </button>
      </div>

      {/* Institutional Certificate Sheet (light surface preserved for official print fidelity) */}
      <article
        aria-label="Certificado de aprobación de la inducción institucional SENA"
        className="bg-white text-[#14241E] border-2 border-[#00324D] rounded-xl overflow-hidden shadow-sm print:shadow-none print:rounded-none"
      >
        {/* Top Institutional Color Band (#39A900 + #00324D) */}
        <div className="h-3 bg-[#39A900]" />
        <div className="h-1.5 bg-[#00324D]" />

        <div className="p-8 sm:p-12 space-y-8">
          {/* Header with SENA Logosímbolo & Escudo */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-6 border-b border-[#DCE3DF]">
            <div className="flex items-center gap-4">
              <SenaLogo variant="official" className="h-14 w-auto shrink-0" />
              <div className="text-left">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#2B7A0B]">
                  Servicio Nacional de Aprendizaje · SENA
                </p>
                <p className="text-sm font-bold text-[#00324D] mt-0.5">{regionalLabel}</p>
                <p className="text-xs text-[#4A5D55]">{centerLabel}</p>
              </div>
            </div>
            <SenaEscudo className="h-16 w-auto shrink-0" title="Escudo institucional del SENA" />
          </div>

          {/* Certificate Title & Learner Dynamic Data */}
          <div className="text-center space-y-5 py-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#ECFDF5] border border-[#2B7A0B]/30 text-[#2B7A0B] text-xs font-semibold">
              <CheckCircle2 className="w-4 h-4" />
              Constancia Digital de Aprobación · Inducción Institucional
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#00324D] tracking-tight">
              CERTIFICADO DE APROBACIÓN DE INDUCCIÓN SENA
            </h3>

            <p className="text-sm text-[#4A5D55] max-w-2xl mx-auto leading-relaxed">
              Se hace constar que el aprendiz identificado a continuación completó y aprobó satisfactoriamente el proceso de Inducción Institucional (Competencia 240201530 / Identidad, Reglamento del Aprendiz Acuerdo 0009 de 2024 y Acuerdo 002 de 2026):
            </p>

            <div className="py-4 px-6 bg-[#F7F9F8] border border-[#DCE3DF] rounded-xl max-w-2xl mx-auto space-y-2">
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#14241E] tracking-tight">
                {learnerName}
              </p>
              <p className="text-sm text-[#4A5D55]">
                Documento de identificación:{' '}
                <span className="font-mono font-semibold text-[#00324D] tabular-nums">
                  {documentNumber}
                </span>
              </p>
            </div>
          </div>

          {/* Dynamic Metadata Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-5 bg-[#F7F9F8] border border-[#DCE3DF] rounded-xl text-xs">
            <div>
              <p className="text-[#4A5D55]">Ficha / Cohorte</p>
              <p className="font-mono font-semibold text-[#14241E] mt-0.5 tabular-nums">{fichaCode}</p>
            </div>
            <div>
              <p className="text-[#4A5D55]">Programa de Formación</p>
              <p className="font-semibold text-[#14241E] mt-0.5">{programName}</p>
            </div>
            <div>
              <p className="text-[#4A5D55]">Resultado Obtenido</p>
              <p className="font-mono font-semibold text-[#2B7A0B] mt-0.5 tabular-nums">
                {scorePercent}% ({correctCount}/{totalQuestions} aciertos · Aprobado)
              </p>
            </div>
            <div>
              <p className="text-[#4A5D55]">Fecha de Aprobación</p>
              <p className="font-semibold text-[#14241E] mt-0.5">{formattedDate}</p>
            </div>
          </div>

          {/* Signatures & Pending Center Official Template Notice */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-[#DCE3DF] text-xs">
            <div className="space-y-1">
              <div className="h-10 border-b border-[#B8C7BF] flex items-end pb-1">
                <span className="font-medium text-[#14241E]">{instructorName || '[Instructor responsable — Por precisar]'}</span>
              </div>
              <p className="font-semibold text-[#00324D]">Instructor Líder de Inducción</p>
              <p className="text-[#4A5D55]">Registro validado en ficha {fichaCode}</p>
            </div>

            <div className="space-y-1">
              <div className="h-10 border-b border-[#B8C7BF] flex items-end pb-1">
                <span className="text-[#4A5D55] italic">
                  [Firma / Aval oficial de Coordinación o Subdirección — Punto a completar]
                </span>
              </div>
              <p className="font-semibold text-[#00324D]">Validación Institucional del Centro</p>
              <p className="text-[#4A5D55]">
                Constancia generada dinámicamente · Código de verificación:{' '}
                <span className="font-mono tabular-nums">{attemptId.slice(0, 12).toUpperCase()}</span>
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-[#EEF2F0] border border-[#DCE3DF] flex items-start gap-2.5 text-[11px] text-[#4A5D55] leading-relaxed">
            <Award className="w-4 h-4 text-[#2B7A0B] shrink-0 mt-0.5" />
            <p>
              Nota institucional: Este certificado aplica los colores (#39A900, #2B7A0B, #00324D) y vectores oficiales del Manual de Identidad Visual SENA 2024 suministrados en el aplicativo. La plantilla oficial de certificación académica y las firmas institucionales del Centro quedan señaladas como puntos a completar al formalizar el registro en SOFÍA Plus.
            </p>
          </div>
        </div>
      </article>
    </div>
  );
}
