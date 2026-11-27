import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Timestamp
} from 'firebase/firestore';
import {
  Archive,
  Check,
  Copy,
  Edit3,
  FolderKanban,
  LogIn,
  LogOut,
  Plus,
  Radio,
  RotateCcw,
  Search,
  ShieldCheck,
  Trash2,
  X
} from 'lucide-react';
import {
  ADMIN_EMAIL,
  auth,
  db,
  FICHA_VALIDATION,
  googleProvider,
  handleFirestoreError,
  onAuthStateChanged,
  OperationType,
  signInWithPopup,
  signOut,
  type FichaShift,
  type FichaStatus,
  type User
} from '../firebase';
import { SenaLogo } from './SenaLogo';

export interface FichaRecord {
  code: string;
  programName: string;
  shift: FichaShift;
  environmentName: string;
  instructorName: string;
  ownerUid: string;
  status: FichaStatus;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

interface InstructorPanelModuleProps {
  onOpenLiveWithFicha: (fichaCode: string) => void;
}

type StatusFilter = 'todas' | 'activa' | 'archivada';

export function InstructorPanelModule({ onOpenLiveWithFicha }: InstructorPanelModuleProps) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [fichas, setFichas] = useState<FichaRecord[]>([]);
  const [loadingFichas, setLoadingFichas] = useState(false);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('todas');
  const [searchTerm, setSearchTerm] = useState('');

  // Form states for creating or editing a Ficha
  const [editingCode, setEditingCode] = useState<string | null>(null);
  const [codeInput, setCodeInput] = useState('');
  const [programInput, setProgramInput] = useState('');
  const [shiftInput, setShiftInput] = useState<FichaShift>('Diurna');
  const [environmentInput, setEnvironmentInput] = useState('');
  const [instructorInput, setInstructorInput] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formFeedback, setFormFeedback] = useState<{ type: 'error' | 'success'; text: string } | null>(null);

  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [confirmDeleteCode, setConfirmDeleteCode] = useState<string | null>(null);
  const [busyCode, setBusyCode] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
      if (currentUser?.displayName && !editingCode) {
        setInstructorInput((prev) => prev || currentUser.displayName || '');
      }
    });
    return () => unsubscribe();
  }, [editingCode]);

  // Upsert private instructor profile once authenticated
  useEffect(() => {
    if (!authReady || !user || !user.emailVerified) return;

    const profileRef = doc(db, 'instructors', user.uid);
    const syncProfile = async () => {
      try {
        const snap = await getDoc(profileRef);
        const safeName = (user.displayName || 'Instructor SENA').trim().slice(0, 80);
        const safeEmail = (user.email || '').trim().slice(0, 160);
        if (!safeEmail) return;

        if (!snap.exists()) {
          await setDoc(profileRef, {
            uid: user.uid,
            displayName: safeName.length >= 2 ? safeName : 'Instructor SENA',
            email: safeEmail,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
          });
        } else {
          await updateDoc(profileRef, {
            displayName: safeName.length >= 2 ? safeName : 'Instructor SENA',
            email: safeEmail,
            updatedAt: serverTimestamp()
          });
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `instructors/${user.uid}`);
      }
    };

    void syncProfile();
  }, [authReady, user]);

  // Real-time listener for fichas scoped to instructor (or all for verified admin)
  useEffect(() => {
    if (!authReady || !user) {
      setFichas([]);
      return;
    }

    setLoadingFichas(true);
    const isBootstrappedAdmin = user.email === ADMIN_EMAIL && user.emailVerified;
    const fichasCollection = collection(db, 'fichas');
    const fichasQuery = isBootstrappedAdmin
      ? query(fichasCollection)
      : query(fichasCollection, where('ownerUid', '==', user.uid));

    const unsubscribe = onSnapshot(
      fichasQuery,
      (snapshot) => {
        const items: FichaRecord[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data() as FichaRecord;
          return {
            code: data.code || docSnap.id,
            programName: data.programName,
            shift: data.shift,
            environmentName: data.environmentName,
            instructorName: data.instructorName,
            ownerUid: data.ownerUid,
            status: data.status,
            createdAt: data.createdAt ?? null,
            updatedAt: data.updatedAt ?? null
          };
        });
        items.sort((a, b) => {
          const timeA = a.updatedAt?.toMillis?.() ?? 0;
          const timeB = b.updatedAt?.toMillis?.() ?? 0;
          return timeB - timeA;
        });
        setFichas(items);
        setLoadingFichas(false);
      },
      (error) => {
        setLoadingFichas(false);
        handleFirestoreError(error, OperationType.LIST, 'fichas');
      }
    );

    return () => unsubscribe();
  }, [authReady, user]);

  async function handleSignIn() {
    setAuthError(null);
    setAuthLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'No fue posible iniciar sesión.';
      if (msg.includes('popup-closed-by-user')) {
        setAuthError('Se cerró la ventana de acceso antes de completar la autenticación.');
      } else if (msg.includes('popup-blocked')) {
        setAuthError('El navegador bloqueó la ventana emergente. Habilita ventanas emergentes para continuar.');
      } else {
        setAuthError('No se pudo completar el inicio de sesión con Google. Inténtalo nuevamente.');
      }
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleSignOut() {
    await signOut(auth);
    resetForm();
  }

  function resetForm() {
    setEditingCode(null);
    setCodeInput('');
    setProgramInput('');
    setShiftInput('Diurna');
    setEnvironmentInput('');
    setInstructorInput(user?.displayName || '');
    setFormFeedback(null);
  }

  function startEditing(ficha: FichaRecord) {
    setEditingCode(ficha.code);
    setCodeInput(ficha.code);
    setProgramInput(ficha.programName);
    setShiftInput(ficha.shift);
    setEnvironmentInput(ficha.environmentName);
    setInstructorInput(ficha.instructorName);
    setFormFeedback(null);
  }

  async function handleSubmitFicha(e: FormEvent) {
    e.preventDefault();
    if (!user) return;
    setFormFeedback(null);

    const normalizedCode = codeInput.trim().toUpperCase();
    const trimmedProgram = programInput.trim();
    const trimmedEnvironment = environmentInput.trim();
    const trimmedInstructor = instructorInput.trim();

    if (
      normalizedCode.length < FICHA_VALIDATION.codeMin ||
      normalizedCode.length > FICHA_VALIDATION.codeMax ||
      !FICHA_VALIDATION.codePattern.test(normalizedCode)
    ) {
      setFormFeedback({
        type: 'error',
        text: 'El código de ficha debe tener entre 3 y 20 caracteres (solo letras, números, guion o guion bajo).'
      });
      return;
    }

    if (
      trimmedProgram.length < FICHA_VALIDATION.programMin ||
      trimmedProgram.length > FICHA_VALIDATION.programMax
    ) {
      setFormFeedback({
        type: 'error',
        text: 'Ingresa el nombre completo del programa de formación (2 a 140 caracteres).'
      });
      return;
    }

    if (
      trimmedEnvironment.length < FICHA_VALIDATION.envMin ||
      trimmedEnvironment.length > FICHA_VALIDATION.envMax
    ) {
      setFormFeedback({
        type: 'error',
        text: 'Indica el Ambiente de aprendizaje asignado (2 a 100 caracteres).'
      });
      return;
    }

    if (
      trimmedInstructor.length < FICHA_VALIDATION.instructorMin ||
      trimmedInstructor.length > FICHA_VALIDATION.instructorMax
    ) {
      setFormFeedback({
        type: 'error',
        text: 'Ingresa el nombre del instructor responsable (2 a 80 caracteres).'
      });
      return;
    }

    setSubmitting(true);
    const targetRef = doc(db, 'fichas', normalizedCode);

    try {
      if (editingCode) {
        await updateDoc(targetRef, {
          programName: trimmedProgram,
          shift: shiftInput,
          environmentName: trimmedEnvironment,
          instructorName: trimmedInstructor,
          updatedAt: serverTimestamp()
        });
        setFormFeedback({
          type: 'success',
          text: `Ficha ${normalizedCode} actualizada correctamente.`
        });
        setEditingCode(null);
        setCodeInput('');
        setProgramInput('');
        setEnvironmentInput('');
      } else {
        let existingSnap;
        try {
          existingSnap = await getDoc(targetRef);
        } catch (err) {
          handleFirestoreError(err, OperationType.GET, `fichas/${normalizedCode}`);
        }

        if (existingSnap && existingSnap.exists()) {
          setFormFeedback({
            type: 'error',
            text: `La ficha ${normalizedCode} ya se encuentra registrada en el sistema.`
          });
          setSubmitting(false);
          return;
        }

        await setDoc(targetRef, {
          code: normalizedCode,
          programName: trimmedProgram,
          shift: shiftInput,
          environmentName: trimmedEnvironment,
          instructorName: trimmedInstructor,
          ownerUid: user.uid,
          status: 'activa',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });

        setFormFeedback({
          type: 'success',
          text: `Ficha ${normalizedCode} creada y habilitada para el ingreso de aprendices.`
        });
        setCodeInput('');
        setProgramInput('');
        setEnvironmentInput('');
      }
    } catch (error) {
      handleFirestoreError(
        error,
        editingCode ? OperationType.UPDATE : OperationType.CREATE,
        `fichas/${normalizedCode}`
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function handleToggleStatus(ficha: FichaRecord) {
    setBusyCode(ficha.code);
    const nextStatus: FichaStatus = ficha.status === 'activa' ? 'archivada' : 'activa';
    const ref = doc(db, 'fichas', ficha.code);
    try {
      await updateDoc(ref, {
        status: nextStatus,
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `fichas/${ficha.code}`);
    } finally {
      setBusyCode(null);
    }
  }

  async function handleDeleteFicha(code: string) {
    setBusyCode(code);
    const ref = doc(db, 'fichas', code);
    try {
      await deleteDoc(ref);
      setConfirmDeleteCode(null);
      if (editingCode === code) {
        resetForm();
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `fichas/${code}`);
    } finally {
      setBusyCode(null);
    }
  }

  function handleCopyCode(code: string) {
    if (navigator.clipboard) {
      void navigator.clipboard.writeText(code);
      setCopiedCode(code);
      window.setTimeout(() => setCopiedCode(null), 1800);
    }
  }

  const activeCount = useMemo(
    () => fichas.filter((f) => f.status === 'activa').length,
    [fichas]
  );
  const archivedCount = useMemo(
    () => fichas.filter((f) => f.status === 'archivada').length,
    [fichas]
  );

  const filteredFichas = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return fichas.filter((item) => {
      const matchesStatus = statusFilter === 'todas' || item.status === statusFilter;
      const matchesSearch =
        !term ||
        item.code.toLowerCase().includes(term) ||
        item.programName.toLowerCase().includes(term) ||
        item.environmentName.toLowerCase().includes(term);
      return matchesStatus && matchesSearch;
    });
  }, [fichas, statusFilter, searchTerm]);

  if (!authReady) {
    return (
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl p-10 text-center">
          <p className="text-sm text-[#4A5D55] dark:text-[#A5B8B0]">
            Verificando sesión de instructor en la nube...
          </p>
        </div>
      </section>
    );
  }

  if (!user) {
    return (
      <section className="max-w-6xl mx-auto px-6 py-12" aria-labelledby="fichas-auth-heading">
        <div className="pb-8 border-b border-[#DCE3DF] dark:border-[#263B32]">
          <p className="text-xs font-medium text-[#2B7A0B] dark:text-[#6CD440] tracking-wide mb-2">
            Panel del Instructor · Etapa 1
          </p>
          <h2 id="fichas-auth-heading" className="text-3xl font-bold text-[#14241E] dark:text-[#EDF4F0] tracking-tight">
            Gestión de Fichas y Grupos en la Nube
          </h2>
          <p className="mt-2 text-base text-[#4A5D55] dark:text-[#A5B8B0] max-w-2xl leading-relaxed">
            Crea y administra las fichas de tus distintos grupos de aprendices con almacenamiento persistente. El acceso autenticado protege la información de cada grupo y ambiente de aprendizaje.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <SenaLogo className="h-9 w-auto shrink-0" />
                <div>
                  <h3 className="text-xl font-semibold text-[#14241E] dark:text-[#EDF4F0]">
                    Acceso exclusivo para Instructores SENA
                  </h3>
                  <p className="text-xs text-[#4A5D55] dark:text-[#A5B8B0]">
                    Autenticación segura con cuenta Google institucional o personal
                  </p>
                </div>
              </div>

              <p className="text-sm text-[#4A5D55] dark:text-[#A5B8B0] leading-relaxed">
                Tus aprendices no necesitan iniciar sesión con Google: ellos ingresarán directamente con su nombre, número de documento y el código de ficha que generes en este panel.
              </p>

              {authError && (
                <div
                  role="alert"
                  className="p-3.5 rounded-lg bg-[#FEF2F2] dark:bg-[#321618] border border-[#DC2626]/30 text-xs text-[#DC2626] dark:text-[#F87171]"
                >
                  {authError}
                </div>
              )}
            </div>

            <div className="mt-6 pt-6 border-t border-[#DCE3DF] dark:border-[#263B32]">
              <button
                type="button"
                disabled={authLoading}
                onClick={handleSignIn}
                className="px-6 py-3 text-sm font-semibold text-white bg-[#2B7A0B] hover:bg-[#226108] dark:bg-[#2F850C] dark:hover:bg-[#399E10] rounded-lg transition-colors inline-flex items-center gap-2.5 disabled:opacity-60 cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                {authLoading ? 'Conectando con Google...' : 'Iniciar sesión con Google'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl p-8 space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#00324D] dark:text-[#7CC4E8]">
              <ShieldCheck className="w-5 h-5" />
              <span>¿Qué habilita este panel?</span>
            </div>
            <ul className="space-y-3 text-sm text-[#4A5D55] dark:text-[#A5B8B0] divide-y divide-[#DCE3DF] dark:divide-[#263B32]">
              <li className="pt-1">
                <span className="font-semibold text-[#14241E] dark:text-[#EDF4F0]">01. Múltiples grupos</span>
                <p className="text-xs mt-0.5">
                  Registra fichas por programa, jornada y Ambiente de aprendizaje en segundos.
                </p>
              </li>
              <li className="pt-3">
                <span className="font-semibold text-[#14241E] dark:text-[#EDF4F0]">02. Persistencia real</span>
                <p className="text-xs mt-0.5">
                  Tus fichas quedan guardadas en Firestore entre jornadas y reinicios del servidor.
                </p>
              </li>
              <li className="pt-3">
                <span className="font-semibold text-[#14241E] dark:text-[#EDF4F0]">03. Base para las siguientes etapas</span>
                <p className="text-xs mt-0.5">
                  Prepara la recepción de evaluaciones gamificadas, historial por ficha y enlaces de video.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-6xl mx-auto px-6 py-12" aria-labelledby="fichas-panel-heading">
      {/* Header & Instructor Identity */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DCE3DF] dark:border-[#263B32]">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#2B7A0B] dark:text-[#6CD440] tracking-wide mb-2">
            Panel del Instructor · Base de Datos Activa
          </p>
          <h2 id="fichas-panel-heading" className="text-3xl font-bold text-[#14241E] dark:text-[#EDF4F0] tracking-tight">
            Gestión de Fichas y Grupos
          </h2>
          <p className="mt-2 text-sm text-[#4A5D55] dark:text-[#A5B8B0]">
            Sesión iniciada como <span className="font-semibold text-[#14241E] dark:text-[#EDF4F0]">{user.displayName || 'Instructor SENA'}</span> ·{' '}
            <span className="font-mono text-xs">{user.email}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 shrink-0">
          <div className="flex items-center gap-6 text-sm">
            <div>
              <p className="text-xs text-[#4A5D55] dark:text-[#A5B8B0]">Activas</p>
              <p className="font-mono text-xl font-bold text-[#2B7A0B] dark:text-[#6CD440] tabular-nums">
                {activeCount}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#4A5D55] dark:text-[#A5B8B0]">Archivadas</p>
              <p className="font-mono text-xl font-bold text-[#4A5D55] dark:text-[#A5B8B0] tabular-nums">
                {archivedCount}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#4A5D55] dark:text-[#A5B8B0]">Total fichas</p>
              <p className="font-mono text-xl font-bold text-[#14241E] dark:text-[#EDF4F0] tabular-nums">
                {fichas.length}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            className="px-3.5 py-2 text-xs font-medium text-[#14241E] dark:text-[#EDF4F0] bg-[#EEF2F0] dark:bg-[#1A2B24] hover:bg-[#DCE3DF] dark:hover:bg-[#243B32] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Cerrar sesión
          </button>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Form: Create or Edit Ficha (5 cols) */}
        <form
          onSubmit={handleSubmitFicha}
          className="lg:col-span-5 bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl p-6 space-y-4"
        >
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#DCE3DF] dark:border-[#263B32]">
            <div className="flex items-center gap-2">
              <FolderKanban className="w-5 h-5 text-[#2B7A0B] dark:text-[#6CD440]" />
              <h3 className="text-lg font-semibold text-[#14241E] dark:text-[#EDF4F0]">
                {editingCode ? `Editar ficha ${editingCode}` : 'Registrar nueva ficha'}
              </h3>
            </div>
            {editingCode && (
              <button
                type="button"
                onClick={resetForm}
                className="text-xs font-medium text-[#4A5D55] dark:text-[#A5B8B0] hover:text-[#14241E] dark:hover:text-[#EDF4F0] inline-flex items-center gap-1 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                Cancelar
              </button>
            )}
          </div>

          <div>
            <label htmlFor="ficha-code" className="block text-xs font-medium text-[#14241E] dark:text-[#EDF4F0] mb-1">
              Código de ficha
            </label>
            <input
              id="ficha-code"
              type="text"
              required
              disabled={Boolean(editingCode)}
              maxLength={FICHA_VALIDATION.codeMax}
              value={codeInput}
              onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
              placeholder="Ej. 2994180"
              className="w-full px-3.5 py-2 text-sm font-mono bg-[#F7F9F8] dark:bg-[#0E1915] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg text-[#14241E] dark:text-[#EDF4F0] placeholder:text-[#6B7F76] disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-[#2B7A0B]"
            />
          </div>

          <div>
            <label htmlFor="ficha-program" className="block text-xs font-medium text-[#14241E] dark:text-[#EDF4F0] mb-1">
              Programa de formación
            </label>
            <input
              id="ficha-program"
              type="text"
              required
              maxLength={FICHA_VALIDATION.programMax}
              value={programInput}
              onChange={(e) => setProgramInput(e.target.value)}
              placeholder="Ej. Análisis y Desarrollo de Software"
              className="w-full px-3.5 py-2 text-sm bg-[#F7F9F8] dark:bg-[#0E1915] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg text-[#14241E] dark:text-[#EDF4F0] placeholder:text-[#6B7F76] focus:outline-none focus:ring-2 focus:ring-[#2B7A0B]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="ficha-shift" className="block text-xs font-medium text-[#14241E] dark:text-[#EDF4F0] mb-1">
                Jornada
              </label>
              <select
                id="ficha-shift"
                value={shiftInput}
                onChange={(e) => setShiftInput(e.target.value as FichaShift)}
                className="w-full px-3 py-2 text-sm bg-[#F7F9F8] dark:bg-[#0E1915] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg text-[#14241E] dark:text-[#EDF4F0] focus:outline-none focus:ring-2 focus:ring-[#2B7A0B]"
              >
                {FICHA_VALIDATION.shifts.map((shift) => (
                  <option key={shift} value={shift}>
                    {shift}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="ficha-env" className="block text-xs font-medium text-[#14241E] dark:text-[#EDF4F0] mb-1">
                Ambiente de aprendizaje
              </label>
              <input
                id="ficha-env"
                type="text"
                required
                maxLength={FICHA_VALIDATION.envMax}
                value={environmentInput}
                onChange={(e) => setEnvironmentInput(e.target.value)}
                placeholder="Ej. Ambiente 302"
                className="w-full px-3.5 py-2 text-sm bg-[#F7F9F8] dark:bg-[#0E1915] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg text-[#14241E] dark:text-[#EDF4F0] placeholder:text-[#6B7F76] focus:outline-none focus:ring-2 focus:ring-[#2B7A0B]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="ficha-instructor" className="block text-xs font-medium text-[#14241E] dark:text-[#EDF4F0] mb-1">
              Instructor responsable
            </label>
            <input
              id="ficha-instructor"
              type="text"
              required
              maxLength={FICHA_VALIDATION.instructorMax}
              value={instructorInput}
              onChange={(e) => setInstructorInput(e.target.value)}
              placeholder="Ej. Carlos Andrés Mejía"
              className="w-full px-3.5 py-2 text-sm bg-[#F7F9F8] dark:bg-[#0E1915] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg text-[#14241E] dark:text-[#EDF4F0] placeholder:text-[#6B7F76] focus:outline-none focus:ring-2 focus:ring-[#2B7A0B]"
            />
          </div>

          {formFeedback && (
            <div
              role="status"
              className={`p-3 rounded-lg border text-xs leading-relaxed ${
                formFeedback.type === 'error'
                  ? 'bg-[#FEF2F2] dark:bg-[#321618] border-[#DC2626]/30 text-[#DC2626] dark:text-[#F87171]'
                  : 'bg-[#ECFDF5] dark:bg-[#0E2B1E] border-[#2B7A0B]/30 text-[#2B7A0B] dark:text-[#6CD440]'
              }`}
            >
              {formFeedback.text}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full px-5 py-2.5 text-sm font-semibold text-white bg-[#2B7A0B] hover:bg-[#226108] dark:bg-[#2F850C] dark:hover:bg-[#399E10] rounded-lg transition-colors inline-flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            {submitting
              ? 'Guardando en la nube...'
              : editingCode
              ? 'Guardar cambios de ficha'
              : 'Crear ficha para inducción'}
          </button>
        </form>

        {/* Right List: Managed Fichas (7 cols) */}
        <div className="lg:col-span-7 bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#DCE3DF] dark:border-[#263B32]">
            <div className="inline-flex items-center gap-1 p-1 bg-[#EEF2F0] dark:bg-[#1A2B24] rounded-lg border border-[#DCE3DF] dark:border-[#263B32] self-start">
              {(
                [
                  { id: 'todas', label: 'Todas' },
                  { id: 'activa', label: 'Activas' },
                  { id: 'archivada', label: 'Archivadas' }
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    statusFilter === tab.id
                      ? 'bg-white dark:bg-[#233830] text-[#14241E] dark:text-[#EDF4F0] shadow-xs'
                      : 'text-[#4A5D55] dark:text-[#A5B8B0] hover:text-[#14241E] dark:hover:text-[#EDF4F0]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative sm:w-60">
              <Search className="w-4 h-4 text-[#4A5D55] dark:text-[#A5B8B0] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar ficha o programa"
                className="w-full pl-9 pr-3 py-2 text-xs bg-[#F7F9F8] dark:bg-[#0E1915] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg text-[#14241E] dark:text-[#EDF4F0] placeholder:text-[#6B7F76] focus:outline-none focus:ring-2 focus:ring-[#2B7A0B]"
              />
            </div>
          </div>

          {loadingFichas ? (
            <div className="py-12 text-center text-sm text-[#4A5D55] dark:text-[#A5B8B0]">
              Sincronizando fichas desde la nube...
            </div>
          ) : filteredFichas.length === 0 ? (
            <div className="py-12 px-4 text-center bg-[#F7F9F8] dark:bg-[#0E1915] border border-dashed border-[#DCE3DF] dark:border-[#263B32] rounded-lg">
              <p className="text-sm font-semibold text-[#14241E] dark:text-[#EDF4F0]">
                {fichas.length === 0
                  ? 'Aún no has registrado ninguna ficha'
                  : 'Ninguna ficha coincide con el filtro actual'}
              </p>
              <p className="mt-1 text-xs text-[#4A5D55] dark:text-[#A5B8B0]">
                {fichas.length === 0
                  ? 'Completa el formulario de la izquierda para crear tu primer grupo de aprendices.'
                  : 'Prueba cambiando el estado o borrando el término de búsqueda.'}
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#DCE3DF] dark:divide-[#263B32]">
              {filteredFichas.map((ficha) => {
                const isActive = ficha.status === 'activa';
                const isConfirmingDelete = confirmDeleteCode === ficha.code;
                const isBusy = busyCode === ficha.code;

                return (
                  <div key={ficha.code} className="py-4 first:pt-0 last:pb-0 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A5D55] dark:text-[#A5B8B0]">
                          <span className="font-mono font-bold text-sm text-[#14241E] dark:text-[#EDF4F0] tabular-nums">
                            {ficha.code}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{ficha.shift}</span>
                          <span aria-hidden="true">·</span>
                          <span>{ficha.environmentName}</span>
                          <span aria-hidden="true">·</span>
                          <span
                            className={`font-semibold ${
                              isActive
                                ? 'text-[#2B7A0B] dark:text-[#6CD440]'
                                : 'text-[#6B7F76] dark:text-[#8CA198]'
                            }`}
                          >
                            {isActive ? 'Activa' : 'Archivada'}
                          </span>
                        </div>
                        <p className="text-base font-semibold text-[#14241E] dark:text-[#EDF4F0]">
                          {ficha.programName}
                        </p>
                        <p className="text-xs text-[#4A5D55] dark:text-[#A5B8B0]">
                          Instructor: {ficha.instructorName}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleCopyCode(ficha.code)}
                          className="px-2.5 py-1.5 text-xs font-medium text-[#14241E] dark:text-[#EDF4F0] bg-[#EEF2F0] dark:bg-[#1A2B24] hover:bg-[#DCE3DF] dark:hover:bg-[#243B32] rounded-md inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                        >
                          {copiedCode === ficha.code ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#2B7A0B] dark:text-[#6CD440]" />
                              Copiado
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              Copiar
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => onOpenLiveWithFicha(ficha.code)}
                          className="px-2.5 py-1.5 text-xs font-medium text-white bg-[#00324D] hover:bg-[#002438] dark:bg-[#0E4D6E] dark:hover:bg-[#136089] rounded-md inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                        >
                          <Radio className="w-3.5 h-3.5" />
                          Sala en Vivo
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs">
                      <button
                        type="button"
                        onClick={() => startEditing(ficha)}
                        className="text-[#4A5D55] dark:text-[#A5B8B0] hover:text-[#14241E] dark:hover:text-[#EDF4F0] inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        Editar datos
                      </button>

                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => void handleToggleStatus(ficha)}
                        className="text-[#4A5D55] dark:text-[#A5B8B0] hover:text-[#14241E] dark:hover:text-[#EDF4F0] inline-flex items-center gap-1 disabled:opacity-50 cursor-pointer"
                      >
                        {isActive ? (
                          <>
                            <Archive className="w-3.5 h-3.5" />
                            Archivar ficha
                          </>
                        ) : (
                          <>
                            <RotateCcw className="w-3.5 h-3.5" />
                            Reactivar ficha
                          </>
                        )}
                      </button>

                      {!isConfirmingDelete ? (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteCode(ficha.code)}
                          className="text-[#DC2626] dark:text-[#F87171] hover:underline inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Eliminar
                        </button>
                      ) : (
                        <span className="inline-flex items-center gap-2 text-[#DC2626] dark:text-[#F87171]">
                          <span>¿Confirmar eliminación?</span>
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => void handleDeleteFicha(ficha.code)}
                            className="font-semibold underline cursor-pointer"
                          >
                            Sí, eliminar
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteCode(null)}
                            className="text-[#4A5D55] dark:text-[#A5B8B0] hover:underline cursor-pointer"
                          >
                            Cancelar
                          </button>
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
