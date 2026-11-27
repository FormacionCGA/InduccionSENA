import { useMemo, useState, type FormEvent } from 'react';
import {
  Award,
  CheckCircle2,
  ClipboardCheck,
  Lock,
  Play,
  Printer,
  RotateCcw,
  ShieldCheck,
  Unlock,
  UserCheck,
  XCircle,
  Eye,
  ExternalLink
} from 'lucide-react';
import { doc, getDoc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import { EVALUATION_QUESTIONS, type EvaluationQuestion } from '../data/senaData';
import {
  ATTEMPT_VALIDATION,
  db,
  FICHA_VALIDATION,
  handleFirestoreError,
  OperationType,
  type AttemptBadgeId
} from '../firebase';
import { SenaLogo } from './SenaLogo';
import { CertificateView } from './CertificateView';
import type { RegionalCenterSelection } from './RegionalCenterFloatingMenu';

export type AccessMode = 'aprendiz' | 'invitado';

type ExamStage = 'setup' | 'levels' | 'playing' | 'level_summary' | 'results' | 'certificate';

const PASSING_THRESHOLD_PERCENT = 75;

interface LevelDefinition {
  id: AttemptBadgeId;
  levelNumber: number;
  axis: EvaluationQuestion['axis'];
  title: string;
  badgeTitle: string;
  description: string;
}

interface VerifiedFichaInfo {
  code: string;
  programName: string;
  shift: string;
  environmentName: string;
  instructorName: string;
  ownerUid: string;
}

interface EvaluationModuleProps {
  onGoToFichas?: () => void;
  regionalSelection?: RegionalCenterSelection;
  accessMode?: AccessMode | null;
  onChangeAccessMode?: (mode: AccessMode) => void;
}

const LEVELS: LevelDefinition[] = [
  {
    id: 'identidad',
    levelNumber: 1,
    axis: 'Identidad SENA',
    title: 'Identidad y Cultura SENA',
    badgeTitle: 'Sello Emblema SENA',
    description: 'Escudo, logosímbolo, himno, valores y sentido institucional.'
  },
  {
    id: 'derechos',
    levelNumber: 2,
    axis: 'Derechos y Deberes',
    title: 'Derechos y Deberes del Aprendiz',
    badgeTitle: 'Sello Compromiso Formativo',
    description: 'Evaluación justa, porte de carné, EPP y asistencia en el Ambiente de aprendizaje.'
  },
  {
    id: 'convivencia',
    levelNumber: 3,
    axis: 'Convivencia y Debido Proceso',
    title: 'Convivencia y Debido Proceso',
    badgeTitle: 'Sello Criterio y Equidad',
    description: 'Integridad académica, medidas formativas, Comité y recursos.'
  },
  {
    id: 'productiva',
    levelNumber: 4,
    axis: 'Etapa Productiva',
    title: 'Etapa Productiva y Proyecto de Vida',
    badgeTitle: 'Sello Proyección Productiva',
    description: 'Alternativas de práctica, seguimiento y trámites de novedades.'
  }
];

function createAttemptId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `att-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function getAppropriationLevel(pct: number): {
  label: 'Nivel Inicial' | 'En Proceso' | 'Apropiado' | 'Referente SENA';
  description: string;
} {
  if (pct >= 90) {
    return {
      label: 'Referente SENA',
      description:
        'Excelente apropiación de la identidad institucional, deberes, derechos y rutas del reglamento.'
    };
  }
  if (pct >= 75) {
    return {
      label: 'Apropiado',
      description:
        'Buen dominio de los criterios clave de inducción. Repasa los puntos con oportunidad de mejora.'
    };
  }
  if (pct >= 50) {
    return {
      label: 'En Proceso',
      description:
        'Comprensión parcial de la normativa. Se recomienda reforzar los casos prácticos del reglamento.'
    };
  }
  return {
    label: 'Nivel Inicial',
    description:
      'Es necesario recorrer nuevamente los módulos de Identidad SENA y Reglamento antes de iniciar etapa lectiva.'
  };
}

export function EvaluationModule({
  onGoToFichas,
  regionalSelection,
  accessMode,
  onChangeAccessMode
}: EvaluationModuleProps) {
  const [stage, setStage] = useState<ExamStage>('setup');
  const [isGuestRun, setIsGuestRun] = useState(false);

  // Apprentice direct entry inputs
  const [learnerName, setLearnerName] = useState('');
  const [documentNumber, setDocumentNumber] = useState('');
  const [fichaCodeInput, setFichaCodeInput] = useState('');
  const [entryLoading, setEntryLoading] = useState(false);
  const [entryError, setEntryError] = useState<string | null>(null);

  // Verified cloud session state
  const [verifiedFicha, setVerifiedFicha] = useState<VerifiedFichaInfo | null>(null);
  const [attemptId, setAttemptId] = useState<string | null>(null);
  const [unlockedLevel, setUnlockedLevel] = useState<number>(1);
  const [completedBadgeIds, setCompletedBadgeIds] = useState<AttemptBadgeId[]>([]);
  const [syncingProgress, setSyncingProgress] = useState(false);
  const [approvalDateIso, setApprovalDateIso] = useState<string | null>(null);

  // Active level & question state
  const [activeLevelIndex, setActiveLevelIndex] = useState<number>(0);
  const [questionIndexInLevel, setQuestionIndexInLevel] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [confirmedIds, setConfirmedIds] = useState<Record<string, boolean>>({});
  const [lastCompletedLevel, setLastCompletedLevel] = useState<LevelDefinition | null>(null);

  const questionsByLevel = useMemo(() => {
    const map: Record<AttemptBadgeId, EvaluationQuestion[]> = {
      identidad: [],
      derechos: [],
      convivencia: [],
      productiva: []
    };
    for (const q of EVALUATION_QUESTIONS) {
      const level = LEVELS.find((l) => l.axis === q.axis);
      if (level) {
        map[level.id].push(q);
      }
    }
    return map;
  }, []);

  const currentLevel = LEVELS[activeLevelIndex] ?? LEVELS[0];
  const levelQuestions = questionsByLevel[currentLevel.id] ?? [];
  const currentQuestion = levelQuestions[questionIndexInLevel] ?? levelQuestions[0];
  const selectedOption = currentQuestion ? answers[currentQuestion.id] : undefined;
  const isConfirmed = currentQuestion ? Boolean(confirmedIds[currentQuestion.id]) : false;

  const totalQuestions = EVALUATION_QUESTIONS.length;
  const totalCorrect = useMemo(() => {
    return EVALUATION_QUESTIONS.reduce((acc, q) => {
      return acc + (answers[q.id] === q.correctOptionId ? 1 : 0);
    }, 0);
  }, [answers]);
  const overallPercent = Math.round((totalCorrect / totalQuestions) * 100);
  const levelInfo = getAppropriationLevel(overallPercent);

  function computeAxisScores(currentAnswers: Record<string, string>) {
    const computePct = (id: AttemptBadgeId) => {
      const qs = questionsByLevel[id];
      if (!qs || qs.length === 0) return 0;
      const ok = qs.filter((q) => currentAnswers[q.id] === q.correctOptionId).length;
      return Math.round((ok / qs.length) * 100);
    };
    return {
      identidad: computePct('identidad'),
      derechos: computePct('derechos'),
      convivencia: computePct('convivencia'),
      productiva: computePct('productiva')
    };
  }

  async function handleRegisterAndStart(e: FormEvent) {
    e.preventDefault();
    setEntryError(null);

    const trimmedName = learnerName.trim();
    const trimmedDoc = documentNumber.trim();
    const normalizedFicha = fichaCodeInput.trim().toUpperCase();

    if (
      trimmedName.length < ATTEMPT_VALIDATION.nameMin ||
      trimmedName.length > ATTEMPT_VALIDATION.nameMax
    ) {
      setEntryError('Ingresa tu nombre completo (entre 2 y 100 caracteres).');
      return;
    }

    if (
      trimmedDoc.length < ATTEMPT_VALIDATION.docMin ||
      trimmedDoc.length > ATTEMPT_VALIDATION.docMax ||
      !ATTEMPT_VALIDATION.documentPattern.test(trimmedDoc)
    ) {
      setEntryError(
        'Ingresa un número de documento válido (4 a 25 caracteres: dígitos, letras, punto o guion).'
      );
      return;
    }

    if (
      normalizedFicha.length < FICHA_VALIDATION.codeMin ||
      normalizedFicha.length > FICHA_VALIDATION.codeMax ||
      !FICHA_VALIDATION.codePattern.test(normalizedFicha)
    ) {
      setEntryError('Ingresa el código de ficha entregado por tu instructor (3 a 20 caracteres).');
      return;
    }

    setEntryLoading(true);
    const fichaRef = doc(db, 'fichas', normalizedFicha);

    let fichaSnap;
    try {
      fichaSnap = await getDoc(fichaRef);
    } catch {
      // Unauthenticated get on missing or archived ficha triggers permission-denied per rules
      setEntryError(
        `No se encontró una ficha activa con el código ${normalizedFicha}. Verifica el código con tu instructor.`
      );
      setEntryLoading(false);
      return;
    }

    if (!fichaSnap.exists()) {
      setEntryError(
        `La ficha ${normalizedFicha} no existe en la plataforma. Verifica el código con tu instructor.`
      );
      setEntryLoading(false);
      return;
    }

    const fichaData = fichaSnap.data() as {
      code: string;
      programName: string;
      shift: string;
      environmentName: string;
      instructorName: string;
      ownerUid: string;
      status: string;
    };

    if (fichaData.status !== 'activa') {
      setEntryError(`La ficha ${normalizedFicha} se encuentra archivada y no admite nuevos ingresos.`);
      setEntryLoading(false);
      return;
    }

    const newAttemptId = createAttemptId();
    const attemptPath = `fichas/${normalizedFicha}/attempts/${newAttemptId}`;

    try {
      await setDoc(doc(db, 'fichas', normalizedFicha, 'attempts', newAttemptId), {
        attemptId: newAttemptId,
        fichaCode: normalizedFicha,
        fichaProgram: String(fichaData.programName).slice(0, 140),
        fichaOwnerUid: fichaData.ownerUid,
        learnerName: trimmedName,
        documentNumber: trimmedDoc,
        status: 'en_progreso',
        unlockedLevel: 1,
        completedLevels: 0,
        correctCount: 0,
        totalQuestions: EVALUATION_QUESTIONS.length,
        scorePercent: 0,
        appropriationLevel: 'En Curso',
        badges: [],
        axisScores: { identidad: 0, derechos: 0, convivencia: 0, productiva: 0 },
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      setEntryLoading(false);
      handleFirestoreError(error, OperationType.CREATE, attemptPath);
    }

    onChangeAccessMode?.('aprendiz');
    setIsGuestRun(false);
    setVerifiedFicha({
      code: normalizedFicha,
      programName: fichaData.programName,
      shift: fichaData.shift,
      environmentName: fichaData.environmentName,
      instructorName: fichaData.instructorName,
      ownerUid: fichaData.ownerUid
    });
    setAttemptId(newAttemptId);
    setUnlockedLevel(1);
    setCompletedBadgeIds([]);
    setApprovalDateIso(null);
    setAnswers({});
    setConfirmedIds({});
    setActiveLevelIndex(0);
    setQuestionIndexInLevel(0);
    setLastCompletedLevel(null);
    setEntryLoading(false);
    setStage('levels');
  }

  function handleStartGuestPreview() {
    onChangeAccessMode?.('invitado');
    setIsGuestRun(true);
    setVerifiedFicha(null);
    setAttemptId(null);
    setUnlockedLevel(LEVELS.length);
    setCompletedBadgeIds([]);
    setApprovalDateIso(null);
    setAnswers({});
    setConfirmedIds({});
    setActiveLevelIndex(0);
    setQuestionIndexInLevel(0);
    setLastCompletedLevel(null);
    setEntryError(null);
    setStage('levels');
  }

  function startLevel(index: number) {
    const targetLevel = LEVELS[index];
    if (!targetLevel || targetLevel.levelNumber > unlockedLevel) return;
    setActiveLevelIndex(index);
    setQuestionIndexInLevel(0);
    setStage('playing');
  }

  async function handleConfirmOrNextInLevel() {
    if (!currentQuestion || !selectedOption) return;

    if (!isConfirmed) {
      setConfirmedIds((prev) => ({ ...prev, [currentQuestion.id]: true }));
      return;
    }

    if (questionIndexInLevel < levelQuestions.length - 1) {
      setQuestionIndexInLevel((i) => i + 1);
      return;
    }

    // Completed all questions in current level -> persist progress & unlock next level
    const nextBadges: AttemptBadgeId[] = completedBadgeIds.includes(currentLevel.id)
      ? completedBadgeIds
      : [...completedBadgeIds, currentLevel.id];

    const nextCompletedCount = nextBadges.length;
    const nextUnlocked = Math.min(4, Math.max(unlockedLevel, currentLevel.levelNumber + 1));
    const allLevelsFinished = nextCompletedCount === LEVELS.length;
    const axisScores = computeAxisScores(answers);
    const totalOk = EVALUATION_QUESTIONS.reduce(
      (acc, q) => acc + (answers[q.id] === q.correctOptionId ? 1 : 0),
      0
    );
    const pct = Math.round((totalOk / totalQuestions) * 100);
    const nextAppropriation = allLevelsFinished ? getAppropriationLevel(pct).label : 'En Curso';

    if (!isGuestRun && verifiedFicha && attemptId) {
      setSyncingProgress(true);
      const attemptRef = doc(db, 'fichas', verifiedFicha.code, 'attempts', attemptId);
      try {
        await updateDoc(attemptRef, {
          status: allLevelsFinished ? 'completado' : 'en_progreso',
          unlockedLevel: nextUnlocked,
          completedLevels: nextCompletedCount,
          correctCount: totalOk,
          scorePercent: pct,
          appropriationLevel: nextAppropriation,
          badges: nextBadges,
          axisScores,
          updatedAt: serverTimestamp()
        });
      } catch (error) {
        setSyncingProgress(false);
        handleFirestoreError(
          error,
          OperationType.UPDATE,
          `fichas/${verifiedFicha.code}/attempts/${attemptId}`
        );
      }
      setSyncingProgress(false);
    }

    if (!isGuestRun && allLevelsFinished && pct >= PASSING_THRESHOLD_PERCENT) {
      setApprovalDateIso((prev) => prev ?? new Date().toISOString());
    } else if (pct < PASSING_THRESHOLD_PERCENT) {
      setApprovalDateIso(null);
    }

    setCompletedBadgeIds(nextBadges);
    setUnlockedLevel(isGuestRun ? LEVELS.length : nextUnlocked);
    setLastCompletedLevel(currentLevel);
    setStage('level_summary');
  }

  function handleResetAttempt() {
    setIsGuestRun(false);
    setVerifiedFicha(null);
    setAttemptId(null);
    setUnlockedLevel(1);
    setCompletedBadgeIds([]);
    setApprovalDateIso(null);
    setAnswers({});
    setConfirmedIds({});
    setActiveLevelIndex(0);
    setQuestionIndexInLevel(0);
    setLastCompletedLevel(null);
    setEntryError(null);
    setStage('setup');
  }

  return (
    <section className="max-w-6xl mx-auto px-6 py-12" aria-labelledby="evaluacion-heading">
      <div className="pb-8 border-b border-[#DCE3DF] dark:border-[#263B32] no-print">
        <p className="text-xs font-medium text-[#2B7A0B] dark:text-[#6CD440] tracking-wide mb-2">
          Módulo 03 · Evaluación Gamificada por Niveles
        </p>
        <h2 id="evaluacion-heading" className="text-3xl font-bold text-[#14241E] dark:text-[#EDF4F0] tracking-tight">
          Evaluación Diagnóstica de Inducción
        </h2>
        <p className="mt-2 text-base text-[#4A5D55] dark:text-[#A5B8B0] max-w-2xl leading-relaxed">
          Ingresa con tu documento y código de ficha para recorrer los cuatro niveles desbloqueables, recibir retroalimentación normativa paso a paso y registrar tu evidencia de aprendizaje.
        </p>
      </div>

      {/* STAGE 1: DIRECT LEARNER ENTRY BY FICHA */}
      {stage === 'setup' && (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleRegisterAndStart}
            className="lg:col-span-7 bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl p-6 lg:p-8 space-y-6"
          >
            <div className="flex items-start gap-3">
              <UserCheck className="w-6 h-6 text-[#2B7A0B] dark:text-[#6CD440] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-xl font-semibold text-[#14241E] dark:text-[#EDF4F0]">
                  Ingreso directo del aprendiz por ficha
                </h3>
                <p className="text-sm text-[#4A5D55] dark:text-[#A5B8B0] mt-1">
                  Tu ingreso y los niveles que superes quedarán registrados automáticamente en la ficha de tu grupo.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="eval-name" className="block text-sm font-medium text-[#14241E] dark:text-[#EDF4F0] mb-1.5">
                  Nombre completo del aprendiz
                </label>
                <input
                  id="eval-name"
                  type="text"
                  required
                  maxLength={ATTEMPT_VALIDATION.nameMax}
                  value={learnerName}
                  onChange={(e) => setLearnerName(e.target.value)}
                  placeholder="Ej. Laura Camila Gómez"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F7F9F8] dark:bg-[#0E1915] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg text-[#14241E] dark:text-[#EDF4F0] placeholder:text-[#6B7F76] dark:placeholder:text-[#7C9188] focus:outline-none focus:ring-2 focus:ring-[#2B7A0B]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="eval-doc" className="block text-sm font-medium text-[#14241E] dark:text-[#EDF4F0] mb-1.5">
                    Número de documento
                  </label>
                  <input
                    id="eval-doc"
                    type="text"
                    required
                    maxLength={ATTEMPT_VALIDATION.docMax}
                    value={documentNumber}
                    onChange={(e) => setDocumentNumber(e.target.value)}
                    placeholder="Ej. 1034567890"
                    className="w-full px-3.5 py-2.5 text-sm font-mono bg-[#F7F9F8] dark:bg-[#0E1915] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg text-[#14241E] dark:text-[#EDF4F0] placeholder:text-[#6B7F76] dark:placeholder:text-[#7C9188] focus:outline-none focus:ring-2 focus:ring-[#2B7A0B]"
                  />
                </div>

                <div>
                  <label htmlFor="eval-ficha" className="block text-sm font-medium text-[#14241E] dark:text-[#EDF4F0] mb-1.5">
                    Código de ficha
                  </label>
                  <input
                    id="eval-ficha"
                    type="text"
                    required
                    maxLength={FICHA_VALIDATION.codeMax}
                    value={fichaCodeInput}
                    onChange={(e) => setFichaCodeInput(e.target.value.toUpperCase())}
                    placeholder="Ej. 2994180"
                    className="w-full px-3.5 py-2.5 text-sm font-mono bg-[#F7F9F8] dark:bg-[#0E1915] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg text-[#14241E] dark:text-[#EDF4F0] placeholder:text-[#6B7F76] dark:placeholder:text-[#7C9188] focus:outline-none focus:ring-2 focus:ring-[#2B7A0B]"
                  />
                </div>
              </div>
            </div>

            {entryError && (
              <div
                role="alert"
                className="p-3.5 rounded-lg bg-[#FEF2F2] dark:bg-[#321618] border border-[#DC2626]/35 text-xs text-[#DC2626] dark:text-[#F87171] space-y-2"
              >
                <p>{entryError}</p>
                {onGoToFichas && (
                  <button
                    type="button"
                    onClick={onGoToFichas}
                    className="font-semibold underline text-[#00324D] dark:text-[#7CC4E8] cursor-pointer"
                  >
                    ¿Eres instructor? Crea o activa la ficha aquí
                  </button>
                )}
              </div>
            )}

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                disabled={entryLoading}
                className="px-6 py-3 text-sm font-semibold text-white bg-[#2B7A0B] hover:bg-[#226108] dark:bg-[#2F850C] dark:hover:bg-[#399E10] rounded-lg transition-colors inline-flex items-center gap-2 disabled:opacity-55 cursor-pointer"
              >
                <ClipboardCheck className="w-4 h-4" />
                {entryLoading ? 'Validando ficha...' : 'Validar ficha e ingresar'}
              </button>
              {onGoToFichas && (
                <button
                  type="button"
                  onClick={onGoToFichas}
                  className="text-xs font-medium text-[#4A5D55] dark:text-[#A5B8B0] hover:text-[#14241E] dark:hover:text-[#EDF4F0] underline cursor-pointer"
                >
                  Panel de Fichas (Instructor)
                </button>
              )}
            </div>
          </form>

          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl p-6 space-y-4">
              <div className="flex items-start gap-3">
                <Eye className="w-5 h-5 text-[#00324D] dark:text-[#7CC4E8] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-base font-semibold text-[#14241E] dark:text-[#EDF4F0]">
                    Acceso como Invitado (Revisión libre)
                  </h3>
                  <p className="text-xs text-[#4A5D55] dark:text-[#A5B8B0] mt-1 leading-relaxed">
                    Permite revisar los 4 niveles y su retroalimentación sin código de ficha ni completar la inducción. No guarda historial ni emite certificado de aprobación.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleStartGuestPreview}
                className={`w-full px-4 py-2.5 text-xs font-semibold rounded-lg border transition-colors inline-flex items-center justify-center gap-2 cursor-pointer ${
                  accessMode === 'invitado'
                    ? 'bg-[#00324D] text-white border-[#00324D] dark:bg-[#0E4D6E] dark:border-[#1B6A94]'
                    : 'bg-[#EEF2F0] dark:bg-[#1A2B24] text-[#14241E] dark:text-[#EDF4F0] border-[#DCE3DF] dark:border-[#263B32] hover:bg-[#DCE3DF] dark:hover:bg-[#243B32]'
                }`}
              >
                <Eye className="w-4 h-4" />
                Explorar evaluación como Invitado
              </button>
            </div>

            <div className="bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl p-6 space-y-4">
              <h3 className="text-base font-semibold text-[#14241E] dark:text-[#EDF4F0]">
                Ruta de 4 niveles desbloqueables
              </h3>
              <div className="space-y-3 divide-y divide-[#DCE3DF] dark:divide-[#263B32]">
                {LEVELS.map((lvl, idx) => (
                  <div key={lvl.id} className={idx > 0 ? 'pt-3' : ''}>
                    <p className="text-sm font-semibold text-[#00324D] dark:text-[#7CC4E8]">
                      Nivel 0{lvl.levelNumber}. {lvl.title}
                    </p>
                    <p className="text-xs text-[#4A5D55] dark:text-[#A5B8B0] mt-0.5 leading-relaxed">
                      {lvl.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STAGE 2: UNLOCKABLE LEVELS MAP */}
      {stage === 'levels' && (verifiedFicha || isGuestRun) && (
        <div className="mt-8 space-y-6">
          {/* Verified Apprentice or Guest Progress Bar */}
          <div className="bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              {isGuestRun ? (
                <>
                  <p className="text-xs text-[#00324D] dark:text-[#7CC4E8] font-semibold">
                    Modo Invitado · Revisión libre del instrumento evaluativo (los 4 niveles están habilitados)
                  </p>
                  <h3 className="text-xl font-bold text-[#14241E] dark:text-[#EDF4F0]">
                    Visitante / Revisor de Contenidos
                  </h3>
                  <p className="text-xs text-[#4A5D55] dark:text-[#A5B8B0]">
                    Sin registro en ficha · Para obtener Certificado de Aprobación ingresa en Modo Aprendiz.
                  </p>
                </>
              ) : (
                <>
                  <p className="text-xs text-[#2B7A0B] dark:text-[#6CD440] font-semibold">
                    Ingreso registrado en ficha {verifiedFicha?.code} · {verifiedFicha?.programName}
                  </p>
                  <h3 className="text-xl font-bold text-[#14241E] dark:text-[#EDF4F0]">
                    {learnerName.trim()} · Doc. <span className="font-mono tabular-nums">{documentNumber.trim()}</span>
                  </h3>
                  <p className="text-xs text-[#4A5D55] dark:text-[#A5B8B0]">
                    {verifiedFicha?.environmentName} · Jornada {verifiedFicha?.shift} · Instructor: {verifiedFicha?.instructorName}
                  </p>
                </>
              )}
              {(regionalSelection?.regional || regionalSelection?.sede) && (
                <p className="text-xs text-[#00324D] dark:text-[#7CC4E8] font-medium">
                  {regionalSelection.regional ? `Regional ${regionalSelection.regional.name}` : 'SENA'}
                  {regionalSelection.sede
                    ? ` · ${regionalSelection.sede.name} (${regionalSelection.sede.centerCode})`
                    : ''}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-6 shrink-0">
              <div>
                <p className="text-xs text-[#4A5D55] dark:text-[#A5B8B0]">Niveles superados</p>
                <p className="font-mono text-2xl font-bold text-[#14241E] dark:text-[#EDF4F0] tabular-nums">
                  {completedBadgeIds.length} / 4
                </p>
              </div>
              <div>
                <p className="text-xs text-[#4A5D55] dark:text-[#A5B8B0]">Dominio acumulado</p>
                <p className="font-mono text-2xl font-bold text-[#2B7A0B] dark:text-[#6CD440] tabular-nums">
                  {overallPercent}%
                </p>
              </div>
            </div>
          </div>

          {/* 4-Level Unlockable Route */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {LEVELS.map((lvl, index) => {
              const isCompleted = completedBadgeIds.includes(lvl.id);
              const isUnlocked = lvl.levelNumber <= unlockedLevel;
              const qs = questionsByLevel[lvl.id];
              const lvlCorrect = qs.filter((q) => answers[q.id] === q.correctOptionId).length;

              return (
                <div
                  key={lvl.id}
                  className={`rounded-xl border p-5 flex flex-col justify-between transition-colors ${
                    isCompleted
                      ? 'bg-[#ECFDF5]/60 dark:bg-[#0E2B1E]/60 border-[#2B7A0B]/40 dark:border-[#4EA82A]/50'
                      : isUnlocked
                      ? 'bg-white dark:bg-[#13201B] border-[#00324D] dark:border-[#7CC4E8]'
                      : 'bg-[#F7F9F8] dark:bg-[#0E1915] border-[#DCE3DF] dark:border-[#263B32] opacity-80'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs font-medium">
                      <span className="font-mono font-semibold text-[#4A5D55] dark:text-[#A5B8B0] tabular-nums">
                        Nivel 0{lvl.levelNumber}
                      </span>
                      {isCompleted ? (
                        <span className="inline-flex items-center gap-1 font-semibold text-[#2B7A0B] dark:text-[#6CD440]">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Completado
                        </span>
                      ) : isUnlocked ? (
                        <span className="inline-flex items-center gap-1 font-semibold text-[#00324D] dark:text-[#7CC4E8]">
                          <Unlock className="w-3.5 h-3.5" />
                          Disponible
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[#6B7F76] dark:text-[#8CA198]">
                          <Lock className="w-3.5 h-3.5" />
                          Bloqueado
                        </span>
                      )}
                    </div>

                    <div>
                      <h4 className="text-base font-bold text-[#14241E] dark:text-[#EDF4F0]">
                        {lvl.title}
                      </h4>
                      <p className="mt-1 text-xs text-[#4A5D55] dark:text-[#A5B8B0] leading-relaxed">
                        {lvl.description}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-[#DCE3DF] dark:border-[#263B32] text-xs">
                      <p className="text-[#4A5D55] dark:text-[#A5B8B0]">
                        Logro: <span className="font-semibold text-[#14241E] dark:text-[#EDF4F0]">{lvl.badgeTitle}</span>
                      </p>
                      {isCompleted && (
                        <p className="font-mono text-[#2B7A0B] dark:text-[#6CD440] font-semibold tabular-nums mt-1">
                          Resultado: {lvlCorrect} / {qs.length} aciertos
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-5">
                    {isUnlocked ? (
                      <button
                        type="button"
                        onClick={() => startLevel(index)}
                        className={`w-full px-4 py-2.5 text-xs font-semibold rounded-lg transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                          isCompleted
                            ? 'bg-white dark:bg-[#13201B] text-[#14241E] dark:text-[#EDF4F0] border border-[#DCE3DF] dark:border-[#263B32] hover:bg-[#EEF2F0] dark:hover:bg-[#1A2B24]'
                            : 'bg-[#2B7A0B] hover:bg-[#226108] dark:bg-[#2F850C] dark:hover:bg-[#399E10] text-white'
                        }`}
                      >
                        <Play className="w-3.5 h-3.5" />
                        {isCompleted ? 'Repasar nivel' : `Iniciar Nivel 0${lvl.levelNumber}`}
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="w-full px-4 py-2.5 text-xs font-medium rounded-lg bg-[#EEF2F0] dark:bg-[#1A2B24] text-[#6B7F76] dark:text-[#8CA198] cursor-not-allowed"
                      >
                        Completa el Nivel 0{lvl.levelNumber - 1}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <button
              type="button"
              onClick={handleResetAttempt}
              className="px-4 py-2 text-xs font-medium text-[#4A5D55] dark:text-[#A5B8B0] hover:text-[#14241E] dark:hover:text-[#EDF4F0] cursor-pointer"
            >
              {isGuestRun ? 'Salir de Modo Invitado / Ingresar como Aprendiz' : 'Cambiar aprendiz o ficha'}
            </button>

            {(completedBadgeIds.length === LEVELS.length || isGuestRun) && (
              <button
                type="button"
                onClick={() => setStage('results')}
                className="px-6 py-3 text-sm font-semibold text-white bg-[#00324D] hover:bg-[#002438] dark:bg-[#0E4D6E] dark:hover:bg-[#136089] rounded-lg inline-flex items-center gap-2 cursor-pointer"
              >
                <Award className="w-4 h-4" />
                {isGuestRun ? 'Ver resumen de revisión (Invitado)' : 'Ver informe final de inducción'}
              </button>
            )}
          </div>
        </div>
      )}

      {/* STAGE 3: PLAYING LEVEL WITH STEP-BY-STEP FEEDBACK */}
      {stage === 'playing' && currentQuestion && (
        <div className="mt-8 max-w-3xl mx-auto bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl p-6 lg:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#DCE3DF] dark:border-[#263B32]">
            <div className="text-xs text-[#4A5D55] dark:text-[#A5B8B0] flex flex-wrap items-center gap-2">
              <span className="font-semibold text-[#2B7A0B] dark:text-[#6CD440]">
                Nivel 0{currentLevel.levelNumber} · {currentLevel.title}
              </span>
              <span aria-hidden="true">·</span>
              <span>{currentQuestion.normativeRef}</span>
            </div>
            <span className="text-xs font-mono font-semibold text-[#14241E] dark:text-[#EDF4F0] tabular-nums">
              Caso {questionIndexInLevel + 1} de {levelQuestions.length}
            </span>
          </div>

          <div className="w-full h-1.5 bg-[#EEF2F0] dark:bg-[#1A2B24] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#2B7A0B] dark:bg-[#6CD440] transition-all duration-200 origin-left"
              style={{ width: `${((questionIndexInLevel + 1) / levelQuestions.length) * 100}%` }}
            />
          </div>

          <div className="space-y-3">
            <p className="text-sm text-[#4A5D55] dark:text-[#A5B8B0] bg-[#F7F9F8] dark:bg-[#0E1915] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg p-4 leading-relaxed">
              {currentQuestion.context}
            </p>
            <h3 className="text-xl font-semibold text-[#14241E] dark:text-[#EDF4F0] leading-snug">
              {currentQuestion.question}
            </h3>
          </div>

          <div className="space-y-2.5">
            {currentQuestion.options.map((opt, idx) => {
              const isSelected = selectedOption === opt.id;
              const isCorrect = opt.id === currentQuestion.correctOptionId;
              const letter = String.fromCharCode(65 + idx);

              let style =
                'bg-white dark:bg-[#13201B] border-[#DCE3DF] dark:border-[#263B32] text-[#14241E] dark:text-[#EDF4F0] hover:bg-[#EEF2F0] dark:hover:bg-[#1A2B24]';
              if (!isConfirmed && isSelected) {
                style =
                  'bg-[#F7F9F8] dark:bg-[#0E1915] border-[#00324D] dark:border-[#7CC4E8] ring-1 ring-[#00324D] dark:ring-[#7CC4E8]';
              } else if (isConfirmed) {
                if (isCorrect) {
                  style =
                    'bg-[#ECFDF5] dark:bg-[#0E2B1E] border-[#2B7A0B] dark:border-[#4EA82A] text-[#14241E] dark:text-[#EDF4F0]';
                } else if (isSelected && !isCorrect) {
                  style =
                    'bg-[#FEF2F2] dark:bg-[#321618] border-[#DC2626] dark:border-[#EF4444] text-[#14241E] dark:text-[#EDF4F0]';
                } else {
                  style =
                    'bg-white dark:bg-[#13201B] border-[#DCE3DF] dark:border-[#263B32] text-[#4A5D55] dark:text-[#A5B8B0] opacity-75';
                }
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={isConfirmed}
                  onClick={() =>
                    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: opt.id }))
                  }
                  className={`w-full text-left p-4 rounded-xl border transition-colors flex items-start gap-3 ${
                    isConfirmed ? 'cursor-default' : 'cursor-pointer'
                  } ${style}`}
                >
                  <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-[#EEF2F0] dark:bg-[#1A2B24] text-[#14241E] dark:text-[#EDF4F0] shrink-0 mt-0.5">
                    {letter}
                  </span>
                  <span className="text-sm leading-relaxed flex-1">{opt.text}</span>
                </button>
              );
            })}
          </div>

          {isConfirmed && (
            <div
              className={`p-4 rounded-xl border flex items-start gap-3 ${
                selectedOption === currentQuestion.correctOptionId
                  ? 'bg-[#ECFDF5] dark:bg-[#0E2B1E] border-[#2B7A0B]/40 dark:border-[#4EA82A]/50'
                  : 'bg-[#FEF2F2] dark:bg-[#321618] border-[#DC2626]/40 dark:border-[#EF4444]/50'
              }`}
              role="status"
            >
              {selectedOption === currentQuestion.correctOptionId ? (
                <CheckCircle2 className="w-5 h-5 text-[#2B7A0B] dark:text-[#6CD440] shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-5 h-5 text-[#DC2626] dark:text-[#F87171] shrink-0 mt-0.5" />
              )}
              <div>
                <p className="text-xs font-semibold text-[#14241E] dark:text-[#EDF4F0]">
                  {selectedOption === currentQuestion.correctOptionId
                    ? 'Respuesta correcta · Retroalimentación normativa'
                    : 'Retroalimentación paso a paso'}
                </p>
                <p className="text-sm text-[#14241E] dark:text-[#EDF4F0] mt-1 leading-relaxed">
                  {currentQuestion.explanation}
                </p>
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-[#DCE3DF] dark:border-[#263B32] flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setStage('levels')}
              className="px-4 py-2 text-sm font-medium text-[#4A5D55] dark:text-[#A5B8B0] hover:text-[#14241E] dark:hover:text-[#EDF4F0] cursor-pointer"
            >
              Volver al mapa de niveles
            </button>
            <button
              type="button"
              disabled={!selectedOption || syncingProgress}
              onClick={() => void handleConfirmOrNextInLevel()}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#2B7A0B] hover:bg-[#226108] dark:bg-[#2F850C] dark:hover:bg-[#399E10] rounded-lg disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              {!isConfirmed
                ? 'Verificar respuesta'
                : questionIndexInLevel < levelQuestions.length - 1
                ? 'Siguiente caso'
                : syncingProgress
                ? 'Guardando avance...'
                : `Completar Nivel 0${currentLevel.levelNumber}`}
            </button>
          </div>
        </div>
      )}

      {/* STAGE 4: LEVEL COMPLETED / UNLOCK SUMMARY */}
      {stage === 'level_summary' && lastCompletedLevel && (
        <div className="mt-8 max-w-2xl mx-auto bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl p-8 space-y-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-[#ECFDF5] dark:bg-[#0E2B1E] border border-[#2B7A0B]/30 rounded-xl shrink-0">
              <ShieldCheck className="w-7 h-7 text-[#2B7A0B] dark:text-[#6CD440]" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#2B7A0B] dark:text-[#6CD440]">
                {isGuestRun
                  ? `Nivel 0${lastCompletedLevel.levelNumber} revisado en Modo Invitado`
                  : `Nivel 0${lastCompletedLevel.levelNumber} completado y guardado en la ficha ${verifiedFicha?.code}`}
              </p>
              <h3 className="text-2xl font-bold text-[#14241E] dark:text-[#EDF4F0] mt-1">
                Logro desbloqueado: {lastCompletedLevel.badgeTitle}
              </h3>
              <p className="text-sm text-[#4A5D55] dark:text-[#A5B8B0] mt-1.5 leading-relaxed">
                Has recorrido los casos normativos de <span className="font-semibold text-[#14241E] dark:text-[#EDF4F0]">{lastCompletedLevel.title}</span>.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 p-4 bg-[#F7F9F8] dark:bg-[#0E1915] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg">
            <div>
              <p className="text-xs text-[#4A5D55] dark:text-[#A5B8B0]">Aciertos en este nivel</p>
              <p className="font-mono text-2xl font-bold text-[#14241E] dark:text-[#EDF4F0] tabular-nums mt-0.5">
                {
                  (questionsByLevel[lastCompletedLevel.id] ?? []).filter(
                    (q) => answers[q.id] === q.correctOptionId
                  ).length
                }{' '}
                / {(questionsByLevel[lastCompletedLevel.id] ?? []).length}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#4A5D55] dark:text-[#A5B8B0]">Progreso total de inducción</p>
              <p className="font-mono text-2xl font-bold text-[#2B7A0B] dark:text-[#6CD440] tabular-nums mt-0.5">
                {completedBadgeIds.length} / 4 niveles
              </p>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setStage('levels')}
              className="px-4 py-2.5 text-sm font-medium text-[#14241E] dark:text-[#EDF4F0] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg hover:bg-[#EEF2F0] dark:hover:bg-[#1A2B24] cursor-pointer"
            >
              Ver mapa de niveles
            </button>

            {lastCompletedLevel.levelNumber < LEVELS.length ? (
              <button
                type="button"
                onClick={() => startLevel(lastCompletedLevel.levelNumber)}
                className="px-6 py-2.5 text-sm font-semibold text-white bg-[#2B7A0B] hover:bg-[#226108] dark:bg-[#2F850C] dark:hover:bg-[#399E10] rounded-lg inline-flex items-center gap-2 cursor-pointer"
              >
                <Unlock className="w-4 h-4" />
                Continuar al Nivel 0{lastCompletedLevel.levelNumber + 1}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setStage('results')}
                className="px-6 py-2.5 text-sm font-semibold text-white bg-[#00324D] hover:bg-[#002438] dark:bg-[#0E4D6E] dark:hover:bg-[#136089] rounded-lg inline-flex items-center gap-2 cursor-pointer"
              >
                <Award className="w-4 h-4" />
                Ver informe final de inducción
              </button>
            )}
          </div>
        </div>
      )}

      {/* STAGE 5: FINAL PRINTABLE REPORT */}
      {stage === 'results' && (
        <div className="mt-8 space-y-8">
          <div className="bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl p-6 lg:p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#DCE3DF] dark:border-[#263B32]">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-[#F7F9F8] dark:bg-[#0E1915] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg shrink-0">
                  <SenaLogo className="h-11 w-auto" />
                </div>
                <div>
                  <p className="text-xs text-[#4A5D55] dark:text-[#A5B8B0]">
                    {isGuestRun ? (
                      'Revisión en Modo Invitado · Sin registro en ficha ni certificación'
                    ) : (
                      <>
                        Informe de Inducción SENA · {learnerName.trim() || 'Aprendiz SENA'} · Doc.{' '}
                        <span className="font-mono tabular-nums">{documentNumber.trim() || 'N/A'}</span> · Ficha{' '}
                        <span className="font-mono tabular-nums">{verifiedFicha?.code || 'Sin asignar'}</span>
                      </>
                    )}
                  </p>
                  {(regionalSelection?.regional || regionalSelection?.sede) && (
                    <p className="text-xs text-[#00324D] dark:text-[#7CC4E8] font-medium mt-0.5">
                      {regionalSelection.regional ? `Regional ${regionalSelection.regional.name}` : 'SENA'}
                      {regionalSelection.sede
                        ? ` · ${regionalSelection.sede.name} (Cód. ${regionalSelection.sede.centerCode} · ${regionalSelection.sede.municipality})`
                        : ''}
                    </p>
                  )}
                  <h3 className="text-2xl font-bold text-[#14241E] dark:text-[#EDF4F0] mt-1 flex items-center gap-2.5">
                    <Award className="w-6 h-6 text-[#2B7A0B] dark:text-[#6CD440] shrink-0" strokeWidth={1.75} />
                    Nivel de apropiación: {levelInfo.label}
                  </h3>
                  <p className="text-sm text-[#4A5D55] dark:text-[#A5B8B0] mt-1.5 max-w-2xl leading-relaxed">
                    {levelInfo.description}
                  </p>
                </div>
              </div>

              <div className="text-left md:text-right shrink-0">
                <p className="font-mono text-4xl font-bold text-[#2B7A0B] dark:text-[#6CD440] tabular-nums">
                  {overallPercent}%
                </p>
                <p className="text-xs font-mono text-[#4A5D55] dark:text-[#A5B8B0] tabular-nums mt-1">
                  {totalCorrect} / {totalQuestions} aciertos · {completedBadgeIds.length} sellos
                </p>
              </div>
            </div>

            {/* Dynamic Certificate Link / Approval Gate */}
            <div className="mt-6 no-print">
              {isGuestRun ? (
                <div className="p-4 rounded-xl bg-[#EEF2F0] dark:bg-[#1A2B24] border border-[#DCE3DF] dark:border-[#263B32] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-[#00324D] dark:text-[#7CC4E8]">
                      Acceso como Invitado · Certificado no habilitado
                    </p>
                    <p className="text-xs text-[#4A5D55] dark:text-[#A5B8B0] mt-1 leading-relaxed">
                      El modo invitado permite revisar toda la aplicación sin completar el proceso oficial. Para generar el enlace al Certificado de Aprobación debes ingresar como Aprendiz con tu nombre completo, documento y código de ficha.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleResetAttempt}
                    className="px-4 py-2 text-xs font-semibold text-white bg-[#00324D] hover:bg-[#002438] dark:bg-[#0E4D6E] dark:hover:bg-[#136089] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Ingresar como Aprendiz
                  </button>
                </div>
              ) : completedBadgeIds.length === LEVELS.length && overallPercent >= PASSING_THRESHOLD_PERCENT ? (
                <div className="p-5 rounded-xl bg-[#ECFDF5] dark:bg-[#0E2B1E] border border-[#2B7A0B]/40 dark:border-[#4EA82A]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-[#2B7A0B] dark:text-[#6CD440] inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      Inducción Aprobada ({overallPercent}% · mínimo requerido {PASSING_THRESHOLD_PERCENT}%)
                    </p>
                    <p className="text-base font-bold text-[#14241E] dark:text-[#EDF4F0]">
                      Certificado de Aprobación disponible para {learnerName.trim()}
                    </p>
                    <p className="text-xs text-[#4A5D55] dark:text-[#A5B8B0]">
                      Generado dinámicamente con tus nombres completos, documento {documentNumber.trim()} y la fecha de aprobación de hoy.
                    </p>
                  </div>
                  <a
                    href="#certificado-aprobacion"
                    onClick={(e) => {
                      e.preventDefault();
                      setStage('certificate');
                    }}
                    className="px-5 py-3 text-sm font-semibold text-white bg-[#2B7A0B] hover:bg-[#226108] dark:bg-[#2F850C] dark:hover:bg-[#399E10] rounded-lg inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                  >
                    <Award className="w-4 h-4" />
                    Abrir Certificado de Aprobación
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-[#FEF2F2] dark:bg-[#321618] border border-[#DC2626]/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-[#DC2626] dark:text-[#F87171]">
                      Certificado pendiente de aprobación ({overallPercent}% obtenido · mínimo {PASSING_THRESHOLD_PERCENT}%)
                    </p>
                    <p className="text-xs text-[#4A5D55] dark:text-[#A5B8B0] mt-1 leading-relaxed">
                      Repasa la retroalimentación de los ejes por fortalecer y vuelve a presentar los niveles correspondientes para habilitar el enlace a tu Certificado de Aprobación.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStage('levels')}
                    className="px-4 py-2 text-xs font-semibold text-white bg-[#00324D] hover:bg-[#002438] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Repasar niveles
                  </button>
                </div>
              )}
            </div>

            {/* Earned Institutional Seals & Per-Level Breakdown */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {LEVELS.map((lvl) => {
                const axisQs = questionsByLevel[lvl.id];
                const axisCorrect = axisQs.filter((q) => answers[q.id] === q.correctOptionId).length;
                const axisPct = axisQs.length > 0 ? Math.round((axisCorrect / axisQs.length) * 100) : 0;
                const earned = completedBadgeIds.includes(lvl.id);

                return (
                  <div key={lvl.id} className="p-4 bg-[#F7F9F8] dark:bg-[#0E1915] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg space-y-1">
                    <p className="text-xs font-medium text-[#4A5D55] dark:text-[#A5B8B0]">
                      Nivel 0{lvl.levelNumber} · {lvl.axis}
                    </p>
                    <p className="font-mono text-2xl font-semibold text-[#14241E] dark:text-[#EDF4F0] tabular-nums">
                      {axisPct}%
                    </p>
                    <p className="text-xs font-mono text-[#4A5D55] dark:text-[#A5B8B0] tabular-nums">
                      {axisCorrect} de {axisQs.length} aciertos
                    </p>
                    <p className="text-xs font-semibold text-[#2B7A0B] dark:text-[#6CD440] pt-1">
                      {earned ? lvl.badgeTitle : 'Nivel pendiente'}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 pt-6 border-t border-[#DCE3DF] dark:border-[#263B32] flex flex-wrap items-center justify-between gap-4 no-print">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setStage('levels')}
                  className="px-4 py-2.5 text-sm font-medium text-[#14241E] dark:text-[#EDF4F0] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg hover:bg-[#EEF2F0] dark:hover:bg-[#1A2B24] cursor-pointer"
                >
                  Volver al mapa de niveles
                </button>
                <button
                  type="button"
                  onClick={handleResetAttempt}
                  className="px-4 py-2.5 text-sm font-medium text-[#14241E] dark:text-[#EDF4F0] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg hover:bg-[#EEF2F0] dark:hover:bg-[#1A2B24] inline-flex items-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Nuevo ingreso
                </button>
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#00324D] hover:bg-[#002438] dark:bg-[#0E4D6E] dark:hover:bg-[#136089] rounded-lg inline-flex items-center gap-2 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                Imprimir evidencia de resultado
              </button>
            </div>
          </div>

          <div className="bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl p-6 lg:p-8 space-y-4">
            <h4 className="text-lg font-semibold text-[#14241E] dark:text-[#EDF4F0]">
              Detalle formativo por pregunta
            </h4>
            <div className="divide-y divide-[#DCE3DF] dark:divide-[#263B32]">
              {EVALUATION_QUESTIONS.map((q, idx) => {
                const userChoice = answers[q.id];
                const ok = userChoice === q.correctOptionId;
                const correctText = q.options.find((o) => o.id === q.correctOptionId)?.text;
                return (
                  <div key={q.id} className="py-4 first:pt-0 last:pb-0">
                    <div>
                      <p className="text-xs text-[#4A5D55] dark:text-[#A5B8B0]">
                        <span className="font-mono tabular-nums">{String(idx + 1).padStart(2, '0')}</span> · {q.axis} ·{' '}
                        <span
                          className={
                            ok
                              ? 'text-[#2B7A0B] dark:text-[#6CD440] font-semibold'
                              : 'text-[#DC2626] dark:text-[#F87171] font-semibold'
                          }
                        >
                          {ok ? 'Acertado' : 'Por reforzar'}
                        </span>
                      </p>
                      <p className="text-sm font-semibold text-[#14241E] dark:text-[#EDF4F0] mt-1">{q.question}</p>
                      {!ok && (
                        <p className="text-xs text-[#2B7A0B] dark:text-[#6CD440] font-medium mt-1">
                          Respuesta esperada: {correctText}
                        </p>
                      )}
                      <p className="text-xs text-[#4A5D55] dark:text-[#A5B8B0] mt-1 leading-relaxed">
                        {q.explanation}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* STAGE 6: DYNAMIC APPROVAL CERTIFICATE */}
      {stage === 'certificate' &&
        !isGuestRun &&
        verifiedFicha &&
        attemptId &&
        overallPercent >= PASSING_THRESHOLD_PERCENT && (
          <CertificateView
            learnerName={learnerName.trim()}
            documentNumber={documentNumber.trim()}
            fichaCode={verifiedFicha.code}
            programName={verifiedFicha.programName}
            instructorName={verifiedFicha.instructorName}
            scorePercent={overallPercent}
            correctCount={totalCorrect}
            totalQuestions={totalQuestions}
            approvalDateIso={approvalDateIso ?? new Date().toISOString()}
            attemptId={attemptId}
            regionalSelection={regionalSelection}
            onBackToResults={() => setStage('results')}
          />
        )}
    </section>
  );
}
