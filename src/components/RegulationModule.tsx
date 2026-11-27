import { useState } from 'react';
import { Scale, CheckCircle2, AlertCircle, BookMarked, ArrowRight, FileText, ExternalLink, AlertTriangle } from 'lucide-react';
import {
  REGULATION_RULES,
  DUE_PROCESS_STEPS,
  ATTACHED_DOCUMENTS,
  OFFICIAL_SENA_LINKS,
  type RegulationRule
} from '../data/senaData';
import { InductionInstrumentsModule } from './InductionInstrumentsModule';
import type { RegionalCenterSelection } from './RegionalCenterFloatingMenu';

type CategoryFilter = 'all' | RegulationRule['category'];

const CATEGORY_LABELS: Record<CategoryFilter, string> = {
  all: 'Todos los ejes',
  derechos: 'Derechos',
  deberes: 'Deberes',
  prohibiciones: 'Prohibiciones',
  faltas: 'Faltas y Sanciones',
  productiva: 'Etapa Productiva'
};

interface RegulationModuleProps {
  regionalSelection?: RegionalCenterSelection;
}

export function RegulationModule({ regionalSelection }: RegulationModuleProps) {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [selectedRuleId, setSelectedRuleId] = useState<string>(REGULATION_RULES[0].id);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [activeDueStep, setActiveDueStep] = useState<number>(1);
  const [viewMode, setViewMode] = useState<'reglamento' | 'debido-proceso' | 'instrumentos' | 'documentos'>('reglamento');

  const filteredRules =
    filter === 'all'
      ? REGULATION_RULES
      : REGULATION_RULES.filter((rule) => rule.category === filter);

  const selectedRule =
    filteredRules.find((r) => r.id === selectedRuleId) ?? filteredRules[0] ?? REGULATION_RULES[0];

  const chosenOptionId = selectedAnswers[selectedRule.id];
  const chosenOption = selectedRule.caseStudy.options.find((opt) => opt.id === chosenOptionId);
  const currentStep = DUE_PROCESS_STEPS.find((s) => s.step === activeDueStep) ?? DUE_PROCESS_STEPS[0];

  return (
    <section className="max-w-6xl mx-auto px-6 py-12" aria-labelledby="reglamento-heading">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DCE3DF] dark:border-[#263B32]">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#2B7A0B] dark:text-[#6CD440] tracking-wide mb-2">
            Módulo 02 · Normativa y Convivencia
          </p>
          <h2 id="reglamento-heading" className="text-3xl font-bold text-[#14241E] dark:text-[#EDF4F0] tracking-tight">
            Reglamento del Aprendiz SENA
          </h2>
          <p className="mt-2 text-base text-[#4A5D55] dark:text-[#A5B8B0] leading-relaxed">
            Apropia los derechos, deberes, prohibiciones, rutas de etapa productiva y el debido proceso mediante casos reales que ocurren en los ambientes de aprendizaje.
          </p>
        </div>

        <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EEF2F0] dark:bg-[#1A2B24] rounded-lg border border-[#DCE3DF] dark:border-[#263B32] shrink-0">
          <button
            type="button"
            onClick={() => setViewMode('reglamento')}
            className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'reglamento'
                ? 'bg-white dark:bg-[#233830] text-[#14241E] dark:text-[#EDF4F0] shadow-xs'
                : 'text-[#4A5D55] dark:text-[#A5B8B0] hover:text-[#14241E] dark:hover:text-[#EDF4F0]'
            }`}
          >
            Ejes y Casos Prácticos
          </button>
          <button
            type="button"
            onClick={() => setViewMode('debido-proceso')}
            className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'debido-proceso'
                ? 'bg-white dark:bg-[#233830] text-[#14241E] dark:text-[#EDF4F0] shadow-xs'
                : 'text-[#4A5D55] dark:text-[#A5B8B0] hover:text-[#14241E] dark:hover:text-[#EDF4F0]'
            }`}
          >
            Ruta del Debido Proceso
          </button>
          <button
            type="button"
            onClick={() => setViewMode('instrumentos')}
            className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'instrumentos'
                ? 'bg-white dark:bg-[#233830] text-[#14241E] dark:text-[#EDF4F0] shadow-xs'
                : 'text-[#4A5D55] dark:text-[#A5B8B0] hover:text-[#14241E] dark:hover:text-[#EDF4F0]'
            }`}
          >
            Instrumentos y Crucigrama
          </button>
          <button
            type="button"
            onClick={() => setViewMode('documentos')}
            className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'documentos'
                ? 'bg-white dark:bg-[#233830] text-[#14241E] dark:text-[#EDF4F0] shadow-xs'
                : 'text-[#4A5D55] dark:text-[#A5B8B0] hover:text-[#14241E] dark:hover:text-[#EDF4F0]'
            }`}
          >
            Documentos y Enlaces
          </button>
        </div>
      </div>

      {viewMode === 'reglamento' ? (
        <div className="mt-8 space-y-6">
          {/* Interactive Filter Controls */}
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filtrar ejes del reglamento">
            {(Object.keys(CATEGORY_LABELS) as CategoryFilter[]).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setFilter(cat);
                  const nextList =
                    cat === 'all' ? REGULATION_RULES : REGULATION_RULES.filter((r) => r.category === cat);
                  if (nextList.length > 0 && !nextList.some((r) => r.id === selectedRuleId)) {
                    setSelectedRuleId(nextList[0].id);
                  }
                }}
                className={`px-3.5 py-2 text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === cat
                    ? 'bg-[#00324D] dark:bg-[#0E4D6E] text-white border-[#00324D] dark:border-[#1B6A94]'
                    : 'bg-white dark:bg-[#13201B] text-[#4A5D55] dark:text-[#A5B8B0] border-[#DCE3DF] dark:border-[#263B32] hover:text-[#14241E] dark:hover:text-[#EDF4F0] hover:bg-[#EEF2F0] dark:hover:bg-[#1A2B24]'
                }`}
              >
                {CATEGORY_LABELS[cat]}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* List of Norms (4 cols) */}
            <div className="lg:col-span-4 space-y-2.5">
              {filteredRules.map((rule) => {
                const active = rule.id === selectedRule.id;
                const answered = Boolean(selectedAnswers[rule.id]);
                return (
                  <button
                    key={rule.id}
                    type="button"
                    onClick={() => setSelectedRuleId(rule.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                      active
                        ? 'bg-white dark:bg-[#13201B] border-[#2B7A0B] dark:border-[#6CD440] ring-1 ring-[#2B7A0B] dark:ring-[#6CD440]'
                        : 'bg-white dark:bg-[#13201B] border-[#DCE3DF] dark:border-[#263B32] hover:bg-[#EEF2F0] dark:hover:bg-[#1A2B24]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-[#4A5D55] dark:text-[#A5B8B0]">
                      <span>{CATEGORY_LABELS[rule.category]}</span>
                      {answered && <span className="text-[#2B7A0B] dark:text-[#6CD440] font-medium">Caso resuelto</span>}
                    </div>
                    <p className="mt-1.5 text-sm font-semibold text-[#14241E] dark:text-[#EDF4F0] leading-snug">
                      {rule.title}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Interactive Detail & Case Simulator (8 cols) */}
            <div className="lg:col-span-8 bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl p-6 lg:p-8 space-y-6">
              <div className="pb-5 border-b border-[#DCE3DF] dark:border-[#263B32] flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-[#4A5D55] dark:text-[#A5B8B0]">{selectedRule.articleRef}</p>
                  <h3 className="text-2xl font-semibold text-[#14241E] dark:text-[#EDF4F0] mt-1">
                    {selectedRule.title}
                  </h3>
                </div>
                <BookMarked className="w-6 h-6 text-[#2B7A0B] dark:text-[#6CD440] shrink-0" strokeWidth={1.75} />
              </div>

              <p className="text-base text-[#14241E] dark:text-[#EDF4F0] leading-relaxed">{selectedRule.summary}</p>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-[#00324D] dark:text-[#7CC4E8]">Puntos clave para el aprendiz</p>
                <ul className="space-y-2.5">
                  {selectedRule.keyPoints.map((point, index) => (
                    <li key={index} className="flex items-start gap-2.5 text-sm text-[#4A5D55] dark:text-[#A5B8B0]">
                      <CheckCircle2 className="w-4 h-4 text-[#2B7A0B] dark:text-[#6CD440] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Case Study Interactive Box */}
              <div className="p-5 bg-[#F7F9F8] dark:bg-[#0E1915] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[#2B7A0B] dark:text-[#6CD440]">
                    Simulación en ambiente · Pon a prueba tu criterio
                  </p>
                  <span className="text-xs text-[#4A5D55] dark:text-[#A5B8B0]">Caso práctico</span>
                </div>
                <p className="text-sm font-medium text-[#14241E] dark:text-[#EDF4F0] leading-relaxed">
                  {selectedRule.caseStudy.situation}
                </p>

                <div className="space-y-2.5">
                  {selectedRule.caseStudy.options.map((opt) => {
                    const isSelected = chosenOptionId === opt.id;
                    let stateClasses =
                      'bg-white dark:bg-[#13201B] border-[#DCE3DF] dark:border-[#263B32] text-[#14241E] dark:text-[#EDF4F0] hover:bg-[#EEF2F0] dark:hover:bg-[#1A2B24]';
                    if (isSelected) {
                      stateClasses = opt.isCorrect
                        ? 'bg-[#ECFDF5] dark:bg-[#0E2B1E] border-[#2B7A0B] dark:border-[#4EA82A] text-[#14241E] dark:text-[#EDF4F0]'
                        : 'bg-[#FEF2F2] dark:bg-[#321618] border-[#DC2626] dark:border-[#EF4444] text-[#14241E] dark:text-[#EDF4F0]';
                    }

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setSelectedAnswers((prev) => ({ ...prev, [selectedRule.id]: opt.id }))
                        }
                        className={`w-full text-left p-3.5 rounded-lg border text-sm transition-colors cursor-pointer ${stateClasses}`}
                      >
                        {opt.text}
                      </button>
                    );
                  })}
                </div>

                {chosenOption && (
                  <div
                    className={`p-4 rounded-lg border flex items-start gap-3 ${
                      chosenOption.isCorrect
                        ? 'bg-[#ECFDF5] dark:bg-[#0E2B1E] border-[#2B7A0B]/40 dark:border-[#4EA82A]/50 text-[#14241E] dark:text-[#EDF4F0]'
                        : 'bg-[#FEF2F2] dark:bg-[#321618] border-[#DC2626]/40 dark:border-[#EF4444]/50 text-[#14241E] dark:text-[#EDF4F0]'
                    }`}
                    role="status"
                  >
                    {chosenOption.isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-[#2B7A0B] dark:text-[#6CD440] shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-[#DC2626] dark:text-[#F87171] shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p className="text-xs font-semibold">
                        {chosenOption.isCorrect ? 'Criterio Reglamentario Correcto' : 'Atención Normativa'}
                      </p>
                      <p className="text-sm mt-1 leading-relaxed">{chosenOption.feedback}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : viewMode === 'debido-proceso' ? (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Stepper (5 cols) */}
          <div className="lg:col-span-5 bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl p-5 space-y-2.5">
            <div className="flex items-center justify-between pb-3 border-b border-[#DCE3DF] dark:border-[#263B32]">
              <p className="text-sm font-semibold text-[#14241E] dark:text-[#EDF4F0]">
                Etapas del Debido Proceso
              </p>
              <Scale className="w-5 h-5 text-[#2B7A0B] dark:text-[#6CD440]" strokeWidth={1.75} />
            </div>

            {DUE_PROCESS_STEPS.map((item) => {
              const active = item.step === activeDueStep;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveDueStep(item.step)}
                  className={`w-full text-left p-3.5 rounded-lg border transition-colors flex items-center gap-3 cursor-pointer ${
                    active
                      ? 'bg-[#00324D] dark:bg-[#0E4D6E] text-white border-[#00324D] dark:border-[#1B6A94]'
                      : 'bg-[#F7F9F8] dark:bg-[#0E1915] text-[#14241E] dark:text-[#EDF4F0] border-[#DCE3DF] dark:border-[#263B32] hover:bg-[#EEF2F0] dark:hover:bg-[#1A2B24]'
                  }`}
                >
                  <span
                    className={`font-mono text-sm font-semibold w-7 h-7 rounded-md flex items-center justify-center shrink-0 tabular-nums ${
                      active
                        ? 'bg-white/15 text-white'
                        : 'bg-white dark:bg-[#13201B] text-[#00324D] dark:text-[#7CC4E8] border border-[#DCE3DF] dark:border-[#263B32]'
                    }`}
                  >
                    {item.step}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold truncate">{item.title}</p>
                    <p className={`text-xs truncate ${active ? 'text-white/80' : 'text-[#4A5D55] dark:text-[#A5B8B0]'}`}>
                      {item.actor}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              );
            })}
          </div>

          {/* Step Details (7 cols) */}
          <div className="lg:col-span-7 bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl p-6 lg:p-8 space-y-6">
            <div>
              <p className="text-xs font-mono text-[#4A5D55] dark:text-[#A5B8B0] tabular-nums">
                Etapa 0{currentStep.step} de 0{DUE_PROCESS_STEPS.length} · Garantía Institucional
              </p>
              <h3 className="text-2xl font-semibold text-[#14241E] dark:text-[#EDF4F0] mt-1">{currentStep.title}</h3>
              <p className="text-sm text-[#2B7A0B] dark:text-[#6CD440] font-medium mt-1">
                Responsable: {currentStep.actor}
              </p>
            </div>

            <p className="text-base text-[#14241E] dark:text-[#EDF4F0] leading-relaxed">{currentStep.description}</p>

            <div className="p-5 bg-[#EEF2F0] dark:bg-[#1A2B24] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg">
              <p className="text-xs font-semibold text-[#00324D] dark:text-[#7CC4E8] mb-1">
                Garantía que protege al aprendiz
              </p>
              <p className="text-sm text-[#14241E] dark:text-[#EDF4F0] leading-relaxed">
                {currentStep.normativeGuarantee}
              </p>
            </div>

            <div className="pt-4 border-t border-[#DCE3DF] dark:border-[#263B32] flex items-center justify-between gap-4">
              <button
                type="button"
                disabled={activeDueStep <= 1}
                onClick={() => setActiveDueStep((s) => Math.max(1, s - 1))}
                className="px-4 py-2 text-sm font-medium rounded-lg border border-[#DCE3DF] dark:border-[#263B32] text-[#14241E] dark:text-[#EDF4F0] hover:bg-[#EEF2F0] dark:hover:bg-[#1A2B24] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                Etapa anterior
              </button>
              <button
                type="button"
                disabled={activeDueStep >= DUE_PROCESS_STEPS.length}
                onClick={() => setActiveDueStep((s) => Math.min(DUE_PROCESS_STEPS.length, s + 1))}
                className="px-4 py-2 text-sm font-medium rounded-lg bg-[#2B7A0B] text-white hover:bg-[#226108] dark:bg-[#2F850C] dark:hover:bg-[#399E10] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                Siguiente etapa
              </button>
            </div>
          </div>
        </div>
      ) : viewMode === 'instrumentos' ? (
        <InductionInstrumentsModule regionalSelection={regionalSelection} />
      ) : (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Official Attached Documents (7 cols) */}
          <div className="lg:col-span-7 bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl p-6 lg:p-8 space-y-5">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#DCE3DF] dark:border-[#263B32]">
              <div>
                <p className="text-xs font-medium text-[#2B7A0B] dark:text-[#6CD440]">
                  Repositorio Documental de la Inducción ({ATTACHED_DOCUMENTS.length} documentos)
                </p>
                <h3 className="text-xl font-semibold text-[#14241E] dark:text-[#EDF4F0] mt-1">
                  Documentos Anexados y Pertinencia Normativa
                </h3>
              </div>
              <FileText className="w-6 h-6 text-[#2B7A0B] dark:text-[#6CD440] shrink-0" strokeWidth={1.75} />
            </div>

            <div className="divide-y divide-[#DCE3DF] dark:divide-[#263B32]">
              {ATTACHED_DOCUMENTS.map((docItem) => {
                const statusColor =
                  docItem.status === 'vigente'
                    ? 'text-[#2B7A0B] dark:text-[#6CD440]'
                    : docItem.status === 'marco-doctrinario'
                      ? 'text-[#00324D] dark:text-[#7CC4E8]'
                      : 'text-[#B45309] dark:text-[#FBBF24]';
                return (
                  <div key={docItem.id} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-mono text-[#4A5D55] dark:text-[#A5B8B0]">{docItem.code}</span>
                        <span aria-hidden="true">·</span>
                        <span className={`font-semibold inline-flex items-center gap-1 ${statusColor}`}>
                          {docItem.status === 'referente-historico' && <AlertTriangle className="w-3.5 h-3.5" />}
                          {docItem.statusLabel}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-[#14241E] dark:text-[#EDF4F0]">{docItem.title}</p>
                      <p className="text-xs text-[#4A5D55] dark:text-[#A5B8B0] leading-relaxed">
                        {docItem.pertinenceNote}
                      </p>
                    </div>
                    <a
                      href={docItem.localHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#DCE3DF] dark:border-[#263B32] bg-[#F7F9F8] dark:bg-[#0E1915] text-[#14241E] dark:text-[#EDF4F0] hover:bg-[#EEF2F0] dark:hover:bg-[#1A2B24] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 self-start"
                    >
                      Abrir documento
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Verified Official SENA Portals (5 cols) */}
          <div className="lg:col-span-5 bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl p-6 space-y-5">
            <div className="pb-4 border-b border-[#DCE3DF] dark:border-[#263B32]">
              <p className="text-xs font-medium text-[#00324D] dark:text-[#7CC4E8]">
                Ecosistema Digital Verificado
              </p>
              <h3 className="text-xl font-semibold text-[#14241E] dark:text-[#EDF4F0] mt-1">
                Portales Oficiales SENA
              </h3>
              <p className="text-xs text-[#4A5D55] dark:text-[#A5B8B0] mt-1">
                Enlaces oficiales verificados del dominio institucional sena.edu.co para trámites, formación y consulta normativa.
              </p>
            </div>

            <div className="divide-y divide-[#DCE3DF] dark:divide-[#263B32]">
              {OFFICIAL_SENA_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3.5 first:pt-0 last:pb-0 flex items-start justify-between gap-3 group"
                >
                  <div className="min-w-0">
                    <p className="text-xs text-[#2B7A0B] dark:text-[#6CD440] font-medium">{link.category}</p>
                    <p className="text-sm font-semibold text-[#14241E] dark:text-[#EDF4F0] group-hover:text-[#2B7A0B] dark:group-hover:text-[#6CD440] transition-colors">
                      {link.name}
                    </p>
                    <p className="text-xs text-[#4A5D55] dark:text-[#A5B8B0] mt-0.5 leading-relaxed">
                      {link.description}
                    </p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#4A5D55] dark:text-[#A5B8B0] group-hover:text-[#2B7A0B] dark:group-hover:text-[#6CD440] shrink-0 mt-1" />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
