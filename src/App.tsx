import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, Compass, Scale, ClipboardCheck, Radio, Moon, Sun, UserCheck, Eye, ExternalLink, Video } from 'lucide-react';
import { HERO_IMAGE_URL, CLASSROOM_IMAGE_URL } from './data/senaData';
import { ResilientImage } from './components/ResilientImage';
import { SenaLogo } from './components/SenaLogo';
import { ErrorBoundary } from './components/ErrorBoundary';
import { IdentityModule } from './components/IdentityModule';
import { RegulationModule } from './components/RegulationModule';
import { EvaluationModule, type AccessMode } from './components/EvaluationModule';
import { LiveSensitizationModule } from './components/LiveSensitizationModule';
import { InstructorPanelModule } from './components/InstructorPanelModule';
import {
  RegionalCenterFloatingMenu,
  type RegionalCenterSelection
} from './components/RegionalCenterFloatingMenu';
import { SENA_REGIONALES, SENA_SEDES } from './data/senaRegionalesData';

type AppSection = 'inicio' | 'identidad' | 'reglamento' | 'evaluacion' | 'envivo' | 'fichas';

export default function App() {
  const [activeSection, setActiveSection] = useState<AppSection>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('sala') || window.location.hash === '#en-vivo') {
        return 'envivo';
      }
    }
    return 'inicio';
  });

  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const stored = window.localStorage.getItem('sena-theme');
      if (stored === 'dark') return true;
      if (stored === 'light') return false;
      return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    }
    return false;
  });

  const [isThemeBlurring, setIsThemeBlurring] = useState(false);
  const [selectedLiveFicha, setSelectedLiveFicha] = useState<string | undefined>(undefined);
  const [accessMode, setAccessMode] = useState<AccessMode | null>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.sessionStorage.getItem('sena-access-mode');
      if (saved === 'aprendiz' || saved === 'invitado') return saved;
    }
    return null;
  });
  const [regionalSelection, setRegionalSelection] = useState<RegionalCenterSelection>(() => {
    if (typeof window !== 'undefined') {
      try {
        const raw = window.localStorage.getItem('sena-regional-selection');
        if (raw) {
          const parsed = JSON.parse(raw) as { regionalCode?: number; sedeId?: string };
          const regional =
            typeof parsed.regionalCode === 'number'
              ? SENA_REGIONALES.find((r) => r.code === parsed.regionalCode) ?? null
              : null;
          const sede =
            typeof parsed.sedeId === 'string'
              ? SENA_SEDES.find((s) => s.id === parsed.sedeId) ?? null
              : null;
          return { regional, sede };
        }
      } catch {
        // ignore invalid localStorage data
      }
    }
    return { regional: null, sede: null };
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    window.localStorage.setItem('sena-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  useEffect(() => {
    window.localStorage.setItem(
      'sena-regional-selection',
      JSON.stringify({
        regionalCode: regionalSelection.regional?.code ?? null,
        sedeId: regionalSelection.sede?.id ?? null
      })
    );
  }, [regionalSelection]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeSection]);

  function selectAccessMode(mode: AccessMode) {
    setAccessMode(mode);
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem('sena-access-mode', mode);
    }
  }

  function navigateTo(section: AppSection) {
    setActiveSection(section);
  }

  function handleToggleTheme() {
    if (isThemeBlurring) return;
    setIsThemeBlurring(true);
    window.setTimeout(() => {
      setIsDark((prev) => !prev);
    }, 150);
    window.setTimeout(() => {
      setIsThemeBlurring(false);
    }, 420);
  }

  return (
    <div
      className={`min-h-screen flex flex-col bg-[#F7F9F8] dark:bg-[#0B1411] text-[#14241E] dark:text-[#EDF4F0] transition-[background-color,color,filter,opacity] duration-300 ease-out ${
        isThemeBlurring ? 'blur-[6px] opacity-85' : 'blur-0 opacity-100'
      }`}
    >
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-white/95 dark:bg-[#101C18]/95 backdrop-blur-xs border-b border-[#DCE3DF] dark:border-[#263B32] transition-colors duration-300 no-print">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Official SENA Logo + Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigateTo('inicio')}
            className="inline-flex items-center gap-3 py-1 font-display text-lg font-bold tracking-tight text-[#14241E] dark:text-[#EDF4F0] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <SenaLogo className="h-9 w-auto shrink-0" />
            <span>Inducción SENA</span>
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium" aria-label="Navegación principal">
            {(
              [
                { id: 'identidad', label: 'Identidad' },
                { id: 'reglamento', label: 'Reglamento' },
                { id: 'evaluacion', label: 'Evaluación' },
                { id: 'envivo', label: 'En Vivo' },
                { id: 'fichas', label: 'Fichas' }
              ] as const
            ).map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'border-[#2B7A0B] dark:border-[#6CD440] text-[#14241E] dark:text-[#EDF4F0] font-semibold'
                      : 'border-transparent text-[#4A5D55] dark:text-[#A5B8B0] hover:text-[#14241E] dark:hover:text-[#EDF4F0] hover:border-[#DCE3DF] dark:hover:border-[#263B32]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary action + Top-right Theme Switch */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => navigateTo('envivo')}
              className="hidden sm:inline-flex px-4 py-2 text-xs font-semibold text-white bg-[#2B7A0B] hover:bg-[#226108] dark:bg-[#2F850C] dark:hover:bg-[#399E10] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Sala en Vivo
            </button>
            <button
              type="button"
              onClick={handleToggleTheme}
              aria-pressed={isDark}
              aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
              className="px-3 py-2 text-xs font-medium text-[#14241E] dark:text-[#EDF4F0] bg-[#EEF2F0] dark:bg-[#1A2B24] hover:bg-[#DCE3DF] dark:hover:bg-[#243B32] border border-[#DCE3DF] dark:border-[#2C443A] rounded-lg transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isDark ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#FACC15]" />
                  <span>Modo claro</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#00324D]" />
                  <span>Modo oscuro</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Mobile compact sub-navigation (keeps header under 15% mobile viewport) */}
        <div className="md:hidden border-t border-[#DCE3DF] dark:border-[#263B32] px-4 py-2 flex items-center gap-4 overflow-x-auto text-xs font-medium">
          {(
            [
              { id: 'inicio', label: 'Inicio' },
              { id: 'identidad', label: 'Identidad' },
              { id: 'reglamento', label: 'Reglamento' },
              { id: 'evaluacion', label: 'Evaluación' },
              { id: 'envivo', label: 'En Vivo' },
              { id: 'fichas', label: 'Fichas' }
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => navigateTo(item.id)}
              className={`whitespace-nowrap shrink-0 py-1 cursor-pointer ${
                activeSection === item.id
                  ? 'text-[#2B7A0B] dark:text-[#6CD440] font-semibold'
                  : 'text-[#4A5D55] dark:text-[#A5B8B0]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      <main className="flex-1">
        <ErrorBoundary>
          {accessMode && (
            <div className="bg-[#EEF2F0] dark:bg-[#13201B] border-b border-[#DCE3DF] dark:border-[#263B32] no-print">
              <div className="max-w-6xl mx-auto px-6 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-2 font-medium text-[#14241E] dark:text-[#EDF4F0]">
                  {accessMode === 'invitado' ? (
                    <>
                      <Eye className="w-3.5 h-3.5 text-[#00324D] dark:text-[#7CC4E8]" />
                      <span>
                        Modo Invitado activo · Revisión libre de toda la aplicación (sin registro en ficha ni certificado)
                      </span>
                    </>
                  ) : (
                    <>
                      <UserCheck className="w-3.5 h-3.5 text-[#2B7A0B] dark:text-[#6CD440]" />
                      <span>
                        Modo Aprendiz activo · Inducción completa por ficha con emisión de Certificado al aprobar (≥ 75%)
                      </span>
                    </>
                  )}
                </span>
                <button
                  type="button"
                  onClick={() => selectAccessMode(accessMode === 'invitado' ? 'aprendiz' : 'invitado')}
                  className="font-semibold text-[#00324D] dark:text-[#7CC4E8] hover:underline cursor-pointer"
                >
                  {accessMode === 'invitado' ? 'Cambiar a Modo Aprendiz' : 'Cambiar a Modo Invitado'}
                </button>
              </div>
            </div>
          )}

          {activeSection === 'inicio' && (
          <div>
            {/* Initial Access Selector (Invitado vs Aprendiz) */}
            {!accessMode && (
              <section className="max-w-6xl mx-auto px-6 pt-8" aria-labelledby="acceso-inicial-heading">
                <div className="bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl p-6 space-y-5">
                  <div>
                    <p className="text-xs font-medium text-[#00324D] dark:text-[#7CC4E8]">
                      Acceso Inicial · Elige cómo recorrer el aplicativo
                    </p>
                    <h2 id="acceso-inicial-heading" className="text-xl font-bold text-[#14241E] dark:text-[#EDF4F0] mt-1">
                      ¿Ingresas como Aprendiz en inducción o como Invitado para revisar el curso?
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-5 rounded-xl bg-[#F7F9F8] dark:bg-[#0E1915] border border-[#2B7A0B]/40 dark:border-[#4EA82A]/50 flex flex-col justify-between gap-4">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2 text-sm font-bold text-[#14241E] dark:text-[#EDF4F0]">
                          <UserCheck className="w-4 h-4 text-[#2B7A0B] dark:text-[#6CD440]" />
                          Ingreso como Aprendiz (Inducción completa y certificable)
                        </div>
                        <p className="text-xs text-[#4A5D55] dark:text-[#A5B8B0] leading-relaxed">
                          Registra nombres completos, documento de identificación y código de ficha. Guarda tus niveles en la ficha y habilita el enlace al Certificado de Aprobación al aprobar (≥ 75%).
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => selectAccessMode('aprendiz')}
                        className="px-4 py-2.5 text-xs font-semibold text-white bg-[#2B7A0B] hover:bg-[#226108] dark:bg-[#2F850C] dark:hover:bg-[#399E10] rounded-lg inline-flex items-center justify-center gap-2 self-start cursor-pointer"
                      >
                        Continuar como Aprendiz
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="p-5 rounded-xl bg-[#F7F9F8] dark:bg-[#0E1915] border border-[#00324D]/35 dark:border-[#7CC4E8]/40 flex flex-col justify-between gap-4">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2 text-sm font-bold text-[#14241E] dark:text-[#EDF4F0]">
                          <Eye className="w-4 h-4 text-[#00324D] dark:text-[#7CC4E8]" />
                          Ingreso como Invitado (Revisión libre sin registro)
                        </div>
                        <p className="text-xs text-[#4A5D55] dark:text-[#A5B8B0] leading-relaxed">
                          Permite explorar todos los módulos, recursos y la evaluación diagnóstica sin código de ficha ni completar el proceso oficial. No guarda historial ni emite certificado.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => selectAccessMode('invitado')}
                        className="px-4 py-2.5 text-xs font-semibold text-white bg-[#00324D] hover:bg-[#002438] dark:bg-[#0E4D6E] dark:hover:bg-[#136089] rounded-lg inline-flex items-center justify-center gap-2 self-start cursor-pointer"
                      >
                        Ingresar como Invitado
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* Hero 2-Column Split */}
            <section className="max-w-6xl mx-auto px-6 pt-10 pb-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                <div className="lg:col-span-6 flex flex-col justify-between bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl p-8 lg:p-10 transition-colors duration-300">
                  <div>
                    <p className="text-xs font-medium text-[#2B7A0B] dark:text-[#6CD440] tracking-wide mb-3">
                      {regionalSelection.regional
                        ? `Regional ${regionalSelection.regional.name}${
                            regionalSelection.sede ? ` · ${regionalSelection.sede.name}` : ''
                          }`
                        : 'Herramienta Pedagógica para Instructores y Aprendices'}
                    </p>
                    <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#14241E] dark:text-[#EDF4F0] leading-[1.12] tracking-tight">
                      Apropiación del Reglamento e Identidad SENA en el Ambiente de aprendizaje
                    </h1>
                    <p className="mt-4 text-base text-[#4A5D55] dark:text-[#A5B8B0] leading-relaxed">
                      Fortalece el proceso de inducción mediante simulaciones prácticas del Reglamento del Aprendiz, exploración guiada de los símbolos institucionales, evaluación diagnóstica y salas de sensibilización en tiempo real.
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#DCE3DF] dark:border-[#263B32] flex flex-wrap items-center gap-3.5">
                    <a
                      href="/Manual_de_induccion_Aprendices.html"
                      aria-label="Abrir Manual de inducción Aprendices ubicado en la raíz del proyecto"
                      className="group px-5 py-3 text-sm font-semibold text-white bg-[#2B7A0B] hover:bg-[#226108] dark:bg-[#2F850C] dark:hover:bg-[#399E10] border-l-4 border-[#FC7323] rounded-lg transition-colors inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FC7323] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#13201B] cursor-pointer"
                    >
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-[#FC7323] text-[#14241E] shrink-0">
                        <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                      <span>Manual de inducción Aprendices</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => navigateTo('envivo')}
                      className="px-5 py-3 text-sm font-semibold text-white bg-[#00324D] hover:bg-[#002438] dark:bg-[#0E4D6E] dark:hover:bg-[#136089] rounded-lg transition-colors inline-flex items-center gap-2 cursor-pointer"
                    >
                      Iniciar sensibilización en vivo
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateTo('evaluacion')}
                      className="px-5 py-3 text-sm font-semibold text-[#14241E] dark:text-[#EDF4F0] bg-[#EEF2F0] dark:bg-[#1A2B24] hover:bg-[#DCE3DF] dark:hover:bg-[#243B32] rounded-lg transition-colors cursor-pointer"
                    >
                      Evaluar conocimientos
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6 rounded-xl overflow-hidden border border-[#DCE3DF] dark:border-[#263B32] bg-white dark:bg-[#13201B] flex flex-col">
                  <div className="relative flex-1 aspect-16/10 lg:aspect-auto lg:min-h-[340px]">
                    <ResilientImage
                      src={HERO_IMAGE_URL}
                      alt="Sede institucional del SENA con el logosímbolo oficial y la bandera de Colombia"
                      fallbackTitle="Sede Institucional SENA"
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6">
                      <p className="text-xs font-medium text-white/85">
                        Formación Profesional Integral · Inducción en Ambiente de aprendizaje
                      </p>
                      <p className="text-sm font-semibold text-white mt-1">
                        Del reconocimiento institucional al criterio ético en el ambiente de aprendizaje
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* 4-Column Navigation Strip below Hero */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <button
                  type="button"
                  onClick={() => navigateTo('identidad')}
                  className="text-left p-5 bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl hover:border-[#2B7A0B] dark:hover:border-[#6CD440] transition-colors cursor-pointer"
                >
                  <Compass className="w-5 h-5 text-[#2B7A0B] dark:text-[#6CD440]" strokeWidth={1.75} />
                  <p className="mt-3 text-base font-semibold text-[#14241E] dark:text-[#EDF4F0]">
                    01. Identidad SENA
                  </p>
                  <p className="mt-1 text-sm text-[#4A5D55] dark:text-[#A5B8B0] leading-relaxed">
                    Símbolos, himno por estrofas, valores del Código de Integridad e historia.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => navigateTo('reglamento')}
                  className="text-left p-5 bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl hover:border-[#2B7A0B] dark:hover:border-[#6CD440] transition-colors cursor-pointer"
                >
                  <Scale className="w-5 h-5 text-[#2B7A0B] dark:text-[#6CD440]" strokeWidth={1.75} />
                  <p className="mt-3 text-base font-semibold text-[#14241E] dark:text-[#EDF4F0]">
                    02. Reglamento del Aprendiz
                  </p>
                  <p className="mt-1 text-sm text-[#4A5D55] dark:text-[#A5B8B0] leading-relaxed">
                    Derechos, deberes, prohibiciones, etapa productiva y simulador de debido proceso.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => navigateTo('evaluacion')}
                  className="text-left p-5 bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl hover:border-[#2B7A0B] dark:hover:border-[#6CD440] transition-colors cursor-pointer"
                >
                  <ClipboardCheck className="w-5 h-5 text-[#2B7A0B] dark:text-[#6CD440]" strokeWidth={1.75} />
                  <p className="mt-3 text-base font-semibold text-[#14241E] dark:text-[#EDF4F0]">
                    03. Evaluación Diagnóstica
                  </p>
                  <p className="mt-1 text-sm text-[#4A5D55] dark:text-[#A5B8B0] leading-relaxed">
                    Cuestionario situacional con retroalimentación normativa e informe imprimible.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => navigateTo('envivo')}
                  className="text-left p-5 bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl hover:border-[#2B7A0B] dark:hover:border-[#6CD440] transition-colors cursor-pointer"
                >
                  <Radio className="w-5 h-5 text-[#2B7A0B] dark:text-[#6CD440]" strokeWidth={1.75} />
                  <p className="mt-3 text-base font-semibold text-[#14241E] dark:text-[#EDF4F0]">
                    04. Sensibilización en Vivo
                  </p>
                  <p className="mt-1 text-sm text-[#4A5D55] dark:text-[#A5B8B0] leading-relaxed">
                    Votación en tiempo real, dilemas éticos proyectados y muro de compromisos.
                  </p>
                </button>
              </div>
            </section>

            {/* Pedagogical Method Section for Instructors */}
            <section className="max-w-6xl mx-auto px-6 py-10">
              <div className="bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch transition-colors duration-300">
                <div className="lg:col-span-5 aspect-4/3 lg:aspect-auto lg:min-h-[300px]">
                  <ResilientImage
                    src={CLASSROOM_IMAGE_URL}
                    alt="Aprendiz SENA portando el uniforme institucional con logosímbolo oficial"
                    fallbackTitle="Comunidad Educativa SENA"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="lg:col-span-7 p-8 lg:p-10 flex flex-col justify-center">
                  <p className="text-xs font-medium text-[#00324D] dark:text-[#7CC4E8] mb-2">
                    Ruta sugerida para la jornada de inducción
                  </p>
                  <h2 className="font-display text-2xl font-bold text-[#14241E] dark:text-[#EDF4F0]">
                    De la lectura normativa a la apropiación vivencial
                  </h2>
                  <p className="mt-2.5 text-sm text-[#4A5D55] dark:text-[#A5B8B0] leading-relaxed">
                    Diseñado para usarse tanto en el proyector del ambiente como desde los dispositivos de cada aprendiz durante la semana de inducción.
                  </p>
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <p className="text-xs font-mono font-semibold text-[#2B7A0B] dark:text-[#6CD440]">
                        Paso 01 · Contextualizar
                      </p>
                      <p className="text-sm font-medium text-[#14241E] dark:text-[#EDF4F0] mt-1">
                        Recorrer la Identidad SENA y reflexionar sobre el significado del escudo y el himno.
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-mono font-semibold text-[#2B7A0B] dark:text-[#6CD440]">
                        Paso 02 · Analizar
                      </p>
                      <p className="text-sm font-medium text-[#14241E] dark:text-[#EDF4F0] mt-1">
                        Resolver casos reales de derechos, deberes, prohibiciones y debido proceso.
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-mono font-semibold text-[#2B7A0B] dark:text-[#6CD440]">
                        Paso 03 · Sensibilizar
                      </p>
                      <p className="text-sm font-medium text-[#14241E] dark:text-[#EDF4F0] mt-1">
                        Abrir la sala en vivo para debatir dilemas éticos y firmar compromisos en el muro.
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-mono font-semibold text-[#2B7A0B] dark:text-[#6CD440]">
                        Paso 04 · Evaluar
                      </p>
                      <p className="text-sm font-medium text-[#14241E] dark:text-[#EDF4F0] mt-1">
                        Aplicar la evaluación diagnóstica y guardar la evidencia de apropiación por eje.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Video de Inducción para Aprendices SENA (YouTube) */}
            <section className="max-w-6xl mx-auto px-6 pb-12" aria-labelledby="video-induccion-heading">
              <div className="bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch transition-colors duration-300">
                <div className="lg:col-span-5 p-8 lg:p-10 flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-r border-[#DCE3DF] dark:border-[#263B32]">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#2B7A0B] dark:text-[#6CD440] mb-2">
                      <Video className="w-4 h-4 text-[#FC7323]" />
                      <span>Recurso Audiovisual · Inducción SENA</span>
                    </div>
                    <h2 id="video-induccion-heading" className="font-display text-2xl font-bold text-[#14241E] dark:text-[#EDF4F0]">
                      Video de Inducción para Aprendices SENA
                    </h2>
                    <p className="mt-2.5 text-sm text-[#4A5D55] dark:text-[#A5B8B0] leading-relaxed">
                      Presentación audiovisual de bienvenida e introducción al proceso formativo del SENA para acompañar el inicio de tu etapa lectiva y el recorrido por el aplicativo.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href="https://www.youtube.com/watch?v=CUklUlB-LbM"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 text-xs font-semibold text-white bg-[#2B7A0B] hover:bg-[#226108] dark:bg-[#2F850C] dark:hover:bg-[#399E10] border-l-4 border-[#FC7323] rounded-lg transition-colors inline-flex items-center gap-2"
                    >
                      <span>Abrir video en YouTube</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href="/Manual_de_induccion_Aprendices.html"
                      className="px-4 py-2.5 text-xs font-semibold text-[#14241E] dark:text-[#EDF4F0] bg-[#EEF2F0] dark:bg-[#1A2B24] hover:bg-[#DCE3DF] dark:hover:bg-[#243B32] rounded-lg transition-colors"
                    >
                      Ver guía en el Manual
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-7 bg-[#0E1915] flex items-center">
                  <div className="aspect-video w-full">
                    <iframe
                      className="w-full h-full"
                      src="https://www.youtube.com/embed/CUklUlB-LbM"
                      title="Inducción para Aprendices SENA"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {activeSection === 'identidad' && <IdentityModule />}
        {activeSection === 'reglamento' && <RegulationModule regionalSelection={regionalSelection} />}
        {activeSection === 'evaluacion' && (
          <EvaluationModule
            onGoToFichas={() => navigateTo('fichas')}
            regionalSelection={regionalSelection}
            accessMode={accessMode}
            onChangeAccessMode={selectAccessMode}
          />
        )}
        {activeSection === 'envivo' && <LiveSensitizationModule initialFicha={selectedLiveFicha} />}
        {activeSection === 'fichas' && (
          <InstructorPanelModule
            onOpenLiveWithFicha={(fichaCode) => {
              setSelectedLiveFicha(fichaCode);
              navigateTo('envivo');
            }}
          />
        )}
        </ErrorBoundary>
      </main>

      <footer className="border-t border-[#DCE3DF] dark:border-[#263B32] bg-white dark:bg-[#101C18] mt-12 pb-20 sm:pb-16 transition-colors duration-300 no-print">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#4A5D55] dark:text-[#A5B8B0]">
          <div className="flex items-center gap-3">
            <SenaLogo className="h-7 w-auto shrink-0" />
            <p>
              Inducción SENA · Prototipo pedagógico para apropiación del Reglamento del Aprendiz e Identidad Institucional.
              {regionalSelection.sede
                ? ` · ${regionalSelection.regional?.name ?? ''} · ${regionalSelection.sede.name} (${regionalSelection.sede.municipality})`
                : regionalSelection.regional
                  ? ` · Regional ${regionalSelection.regional.name}`
                  : ''}
            </p>
          </div>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => navigateTo('identidad')}
              className="hover:text-[#14241E] dark:hover:text-[#EDF4F0] cursor-pointer"
            >
              Identidad
            </button>
            <button
              type="button"
              onClick={() => navigateTo('reglamento')}
              className="hover:text-[#14241E] dark:hover:text-[#EDF4F0] cursor-pointer"
            >
              Reglamento
            </button>
            <button
              type="button"
              onClick={() => navigateTo('evaluacion')}
              className="hover:text-[#14241E] dark:hover:text-[#EDF4F0] cursor-pointer"
            >
              Evaluación
            </button>
            <button
              type="button"
              onClick={() => navigateTo('envivo')}
              className="hover:text-[#14241E] dark:hover:text-[#EDF4F0] cursor-pointer"
            >
              Sala en Vivo
            </button>
            <button
              type="button"
              onClick={() => navigateTo('fichas')}
              className="hover:text-[#14241E] dark:hover:text-[#EDF4F0] cursor-pointer"
            >
              Fichas
            </button>
          </div>
        </div>
      </footer>

      <RegionalCenterFloatingMenu
        selection={regionalSelection}
        onChange={setRegionalSelection}
      />
    </div>
  );
}
