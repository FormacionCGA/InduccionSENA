import { useMemo, useRef, useState } from 'react';
import {
  ClipboardList,
  Grid3X3,
  Printer,
  RotateCcw,
  CheckCircle2,
  Lightbulb,
  Eye,
  ExternalLink
} from 'lucide-react';
import {
  CHECKLIST_TEMPLATES,
  CROSSWORD_ENTRIES,
  CROSSWORD_GRID_COLS,
  CROSSWORD_GRID_ROWS,
  type ChecklistTemplate,
  type CrosswordEntry
} from '../data/senaData';
import type { RegionalCenterSelection } from './RegionalCenterFloatingMenu';

interface InductionInstrumentsModuleProps {
  regionalSelection?: RegionalCenterSelection;
}

type ChecklistStatus = 'si' | 'no' | null;

interface ChecklistRowState {
  status: ChecklistStatus;
  observation: string;
}

interface CellMeta {
  row: number;
  col: number;
  solution: string;
  entries: CrosswordEntry[];
  badges: string[];
}

function normalizeLetter(raw: string): string {
  return raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .replace(/[^A-Z]/g, '')
    .slice(-1);
}

export function InductionInstrumentsModule({ regionalSelection }: InductionInstrumentsModuleProps) {
  const [subTab, setSubTab] = useState<'listas' | 'crucigrama'>('listas');

  // --- Checklist state ---
  const [activeChecklistId, setActiveChecklistId] = useState<ChecklistTemplate['id']>('conocimiento');
  const [headerMeta, setHeaderMeta] = useState({
    programa: 'Inducción Institucional SENA',
    competencia: '240201530 · Promover la interacción idónea / Inducción',
    resultado: 'Reconocer el rol del aprendiz, la normativa vigente y el ecosistema formativo SENA',
    evidencia: 'Cuestionario situacional y matriz normativa (GFPI-F-135 V02)',
    aprendiz: '',
    instructor: '',
    fecha: new Date().toISOString().slice(0, 10)
  });

  const [rowsByTemplate, setRowsByTemplate] = useState<
    Record<ChecklistTemplate['id'], Record<number, ChecklistRowState>>
  >({
    conocimiento: {},
    desempeno: {},
    producto: {}
  });

  const activeTemplate =
    CHECKLIST_TEMPLATES.find((tpl) => tpl.id === activeChecklistId) ?? CHECKLIST_TEMPLATES[0];

  const activeRows = rowsByTemplate[activeTemplate.id];
  const evaluatedCount = activeTemplate.indicators.filter(
    (ind) => activeRows[ind.number]?.status === 'si' || activeRows[ind.number]?.status === 'no'
  ).length;
  const approvedCount = activeTemplate.indicators.filter(
    (ind) => activeRows[ind.number]?.status === 'si'
  ).length;

  function updateRowState(indicatorNum: number, patch: Partial<ChecklistRowState>) {
    setRowsByTemplate((prev) => {
      const currentTemplateRows = prev[activeTemplate.id];
      const existing = currentTemplateRows[indicatorNum] ?? { status: null, observation: '' };
      return {
        ...prev,
        [activeTemplate.id]: {
          ...currentTemplateRows,
          [indicatorNum]: { ...existing, ...patch }
        }
      };
    });
  }

  function resetCurrentChecklist() {
    setRowsByTemplate((prev) => ({
      ...prev,
      [activeTemplate.id]: {}
    }));
  }

  // --- Crossword state ---
  const cellMap = useMemo(() => {
    const map = new Map<string, CellMeta>();
    for (const entry of CROSSWORD_ENTRIES) {
      for (let i = 0; i < entry.answer.length; i += 1) {
        const r = entry.direction === 'horizontal' ? entry.row : entry.row + i;
        const c = entry.direction === 'horizontal' ? entry.col + i : entry.col;
        const key = `${r},${c}`;
        const existing = map.get(key);
        const badge = i === 0 ? `${entry.number}${entry.direction === 'horizontal' ? 'H' : 'V'}` : null;
        if (existing) {
          existing.entries.push(entry);
          if (badge) existing.badges.push(badge);
        } else {
          map.set(key, {
            row: r,
            col: c,
            solution: entry.answer[i],
            entries: [entry],
            badges: badge ? [badge] : []
          });
        }
      }
    }
    return map;
  }, []);

  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [selectedEntryId, setSelectedEntryId] = useState<string>(CROSSWORD_ENTRIES[0].id);
  const [checked, setChecked] = useState<boolean>(false);
  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const selectedEntry =
    CROSSWORD_ENTRIES.find((entry) => entry.id === selectedEntryId) ?? CROSSWORD_ENTRIES[0];

  const activeEntryCells = useMemo(() => {
    const set = new Set<string>();
    for (let i = 0; i < selectedEntry.answer.length; i += 1) {
      const r = selectedEntry.direction === 'horizontal' ? selectedEntry.row : selectedEntry.row + i;
      const c = selectedEntry.direction === 'horizontal' ? selectedEntry.col + i : selectedEntry.col;
      set.add(`${r},${c}`);
    }
    return set;
  }, [selectedEntry]);

  const completedWordsCount = useMemo(() => {
    return CROSSWORD_ENTRIES.filter((entry) => {
      for (let i = 0; i < entry.answer.length; i += 1) {
        const r = entry.direction === 'horizontal' ? entry.row : entry.row + i;
        const c = entry.direction === 'horizontal' ? entry.col + i : entry.col;
        if ((inputs[`${r},${c}`] ?? '') !== entry.answer[i]) {
          return false;
        }
      }
      return true;
    }).length;
  }, [inputs]);

  function focusCell(row: number, col: number) {
    const el = inputRefs.current[`${row},${col}`];
    if (el) el.focus();
  }

  function handleCellClick(meta: CellMeta) {
    if (meta.entries.length === 1) {
      setSelectedEntryId(meta.entries[0].id);
      return;
    }
    const currentlySelected = meta.entries.some((e) => e.id === selectedEntryId);
    if (currentlySelected) {
      const other = meta.entries.find((e) => e.id !== selectedEntryId);
      if (other) setSelectedEntryId(other.id);
    } else {
      setSelectedEntryId(meta.entries[0].id);
    }
  }

  function handleCellChange(meta: CellMeta, rawValue: string) {
    const letter = normalizeLetter(rawValue);
    const key = `${meta.row},${meta.col}`;
    setChecked(false);
    setInputs((prev) => ({
      ...prev,
      [key]: letter
    }));

    if (letter) {
      const dir = meta.entries.some((e) => e.id === selectedEntry.id)
        ? selectedEntry.direction
        : meta.entries[0].direction;
      const nextRow = dir === 'vertical' ? meta.row + 1 : meta.row;
      const nextCol = dir === 'horizontal' ? meta.col + 1 : meta.col;
      if (cellMap.has(`${nextRow},${nextCol}`)) {
        focusCell(nextRow, nextCol);
      }
    }
  }

  function handleCellKeyDown(meta: CellMeta, e: React.KeyboardEvent<HTMLInputElement>) {
    const key = `${meta.row},${meta.col}`;
    if (e.key === 'Backspace' && !inputs[key]) {
      e.preventDefault();
      const prevRow = selectedEntry.direction === 'vertical' ? meta.row - 1 : meta.row;
      const prevCol = selectedEntry.direction === 'horizontal' ? meta.col - 1 : meta.col;
      if (cellMap.has(`${prevRow},${prevCol}`)) {
        focusCell(prevRow, prevCol);
      }
      return;
    }
    if (e.key === 'ArrowRight' && cellMap.has(`${meta.row},${meta.col + 1}`)) {
      e.preventDefault();
      focusCell(meta.row, meta.col + 1);
    } else if (e.key === 'ArrowLeft' && cellMap.has(`${meta.row},${meta.col - 1}`)) {
      e.preventDefault();
      focusCell(meta.row, meta.col - 1);
    } else if (e.key === 'ArrowDown' && cellMap.has(`${meta.row + 1},${meta.col}`)) {
      e.preventDefault();
      focusCell(meta.row + 1, meta.col);
    } else if (e.key === 'ArrowUp' && cellMap.has(`${meta.row - 1},${meta.col}`)) {
      e.preventDefault();
      focusCell(meta.row - 1, meta.col);
    }
  }

  function handleRevealHint() {
    for (let i = 0; i < selectedEntry.answer.length; i += 1) {
      const r = selectedEntry.direction === 'horizontal' ? selectedEntry.row : selectedEntry.row + i;
      const c = selectedEntry.direction === 'horizontal' ? selectedEntry.col + i : selectedEntry.col;
      const key = `${r},${c}`;
      if ((inputs[key] ?? '') !== selectedEntry.answer[i]) {
        setInputs((prev) => ({ ...prev, [key]: selectedEntry.answer[i] }));
        setChecked(false);
        focusCell(r, c);
        return;
      }
    }
  }

  function handleSolveAll() {
    const solved: Record<string, string> = {};
    cellMap.forEach((meta, key) => {
      solved[key] = meta.solution;
    });
    setInputs(solved);
    setChecked(true);
  }

  function handleResetCrossword() {
    setInputs({});
    setChecked(false);
  }

  const horizontalEntries = CROSSWORD_ENTRIES.filter((e) => e.direction === 'horizontal');
  const verticalEntries = CROSSWORD_ENTRIES.filter((e) => e.direction === 'vertical');

  return (
    <div className="mt-8 space-y-6">
      {/* Sub-navigation between Checklists and Crossword */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl p-4 no-print">
        <div>
          <p className="text-xs font-medium text-[#2B7A0B] dark:text-[#6CD440]">
            Punto 8 · Formato GFPI-F-135 V02 Organizado
          </p>
          <p className="text-sm font-semibold text-[#14241E] dark:text-[#EDF4F0]">
            Instrumentos de Evaluación y Anexo Interactivo de Inducción
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-[#EEF2F0] dark:bg-[#1A2B24] rounded-lg border border-[#DCE3DF] dark:border-[#263B32] self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setSubTab('listas')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'listas'
                ? 'bg-white dark:bg-[#233830] text-[#14241E] dark:text-[#EDF4F0] shadow-xs'
                : 'text-[#4A5D55] dark:text-[#A5B8B0] hover:text-[#14241E] dark:hover:text-[#EDF4F0]'
            }`}
          >
            <ClipboardList className="w-3.5 h-3.5" />
            Listas de Chequeo
          </button>
          <button
            type="button"
            onClick={() => setSubTab('crucigrama')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'crucigrama'
                ? 'bg-white dark:bg-[#233830] text-[#14241E] dark:text-[#EDF4F0] shadow-xs'
                : 'text-[#4A5D55] dark:text-[#A5B8B0] hover:text-[#14241E] dark:hover:text-[#EDF4F0]'
            }`}
          >
            <Grid3X3 className="w-3.5 h-3.5" />
            Crucigrama AA3-EV01
          </button>
        </div>
      </div>

      {subTab === 'listas' ? (
        <div className="space-y-6">
          {/* Template Selector */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 no-print">
            {CHECKLIST_TEMPLATES.map((tpl) => {
              const active = tpl.id === activeTemplate.id;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => setActiveChecklistId(tpl.id)}
                  className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#00324D] dark:bg-[#0E4D6E] text-white border-[#00324D] dark:border-[#1B6A94]'
                      : 'bg-white dark:bg-[#13201B] text-[#14241E] dark:text-[#EDF4F0] border-[#DCE3DF] dark:border-[#263B32] hover:bg-[#EEF2F0] dark:hover:bg-[#1A2B24]'
                  }`}
                >
                  <p className="text-sm font-semibold">{tpl.title}</p>
                  <p className={`text-xs mt-1 leading-relaxed ${active ? 'text-white/80' : 'text-[#4A5D55] dark:text-[#A5B8B0]'}`}>
                    {tpl.subtitle}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Standard SENA Identification Header + Checklist Table */}
          <div className="bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl p-6 lg:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[#DCE3DF] dark:border-[#263B32]">
              <div>
                <p className="text-xs font-mono text-[#2B7A0B] dark:text-[#6CD440]">
                  {activeTemplate.referenceCode}
                </p>
                <h3 className="text-xl font-semibold text-[#14241E] dark:text-[#EDF4F0] mt-1">
                  {activeTemplate.title}
                </h3>
                <p className="text-xs text-[#4A5D55] dark:text-[#A5B8B0] mt-1">
                  {activeTemplate.applicationContext}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0 no-print">
                <button
                  type="button"
                  onClick={resetCurrentChecklist}
                  className="px-3 py-2 text-xs font-medium rounded-lg border border-[#DCE3DF] dark:border-[#263B32] text-[#4A5D55] dark:text-[#A5B8B0] hover:text-[#14241E] dark:hover:text-[#EDF4F0] hover:bg-[#EEF2F0] dark:hover:bg-[#1A2B24] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Limpiar
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#2B7A0B] hover:bg-[#226108] dark:bg-[#2F850C] dark:hover:bg-[#399E10] text-white inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Imprimir formato
                </button>
              </div>
            </div>

            {/* Identification Header Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-[#F7F9F8] dark:bg-[#0E1915] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl">
              {regionalSelection?.regional && (
                <div className="md:col-span-2 text-xs text-[#00324D] dark:text-[#7CC4E8] font-medium">
                  Regional {regionalSelection.regional.name}
                  {regionalSelection.sede ? ` · ${regionalSelection.sede.name} (${regionalSelection.sede.municipality})` : ''}
                </div>
              )}
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-[#4A5D55] dark:text-[#A5B8B0]">Programa de Formación</span>
                <input
                  type="text"
                  value={headerMeta.programa}
                  onChange={(e) => setHeaderMeta((p) => ({ ...p, programa: e.target.value }))}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-[#DCE3DF] dark:border-[#263B32] bg-white dark:bg-[#13201B] text-[#14241E] dark:text-[#EDF4F0]"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-[#4A5D55] dark:text-[#A5B8B0]">Competencia</span>
                <input
                  type="text"
                  value={headerMeta.competencia}
                  onChange={(e) => setHeaderMeta((p) => ({ ...p, competencia: e.target.value }))}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-[#DCE3DF] dark:border-[#263B32] bg-white dark:bg-[#13201B] text-[#14241E] dark:text-[#EDF4F0]"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-[#4A5D55] dark:text-[#A5B8B0]">Resultado de Aprendizaje</span>
                <input
                  type="text"
                  value={headerMeta.resultado}
                  onChange={(e) => setHeaderMeta((p) => ({ ...p, resultado: e.target.value }))}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-[#DCE3DF] dark:border-[#263B32] bg-white dark:bg-[#13201B] text-[#14241E] dark:text-[#EDF4F0]"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-[#4A5D55] dark:text-[#A5B8B0]">Evidencia</span>
                <input
                  type="text"
                  value={headerMeta.evidencia}
                  onChange={(e) => setHeaderMeta((p) => ({ ...p, evidencia: e.target.value }))}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-[#DCE3DF] dark:border-[#263B32] bg-white dark:bg-[#13201B] text-[#14241E] dark:text-[#EDF4F0]"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-[#4A5D55] dark:text-[#A5B8B0]">Nombre del Aprendiz</span>
                <input
                  type="text"
                  placeholder="Nombre completo del aprendiz"
                  value={headerMeta.aprendiz}
                  onChange={(e) => setHeaderMeta((p) => ({ ...p, aprendiz: e.target.value }))}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-[#DCE3DF] dark:border-[#263B32] bg-white dark:bg-[#13201B] text-[#14241E] dark:text-[#EDF4F0]"
                />
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-[#4A5D55] dark:text-[#A5B8B0]">Instructor</span>
                  <input
                    type="text"
                    placeholder="Nombre del instructor"
                    value={headerMeta.instructor}
                    onChange={(e) => setHeaderMeta((p) => ({ ...p, instructor: e.target.value }))}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[#DCE3DF] dark:border-[#263B32] bg-white dark:bg-[#13201B] text-[#14241E] dark:text-[#EDF4F0]"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-[#4A5D55] dark:text-[#A5B8B0]">Fecha</span>
                  <input
                    type="date"
                    value={headerMeta.fecha}
                    onChange={(e) => setHeaderMeta((p) => ({ ...p, fecha: e.target.value }))}
                    className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-[#DCE3DF] dark:border-[#263B32] bg-white dark:bg-[#13201B] text-[#14241E] dark:text-[#EDF4F0] tabular-nums"
                  />
                </label>
              </div>
            </div>

            {/* Verification Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#DCE3DF] dark:border-[#263B32] text-xs font-semibold text-[#00324D] dark:text-[#7CC4E8]">
                    <th className="py-3 pr-3 w-12">N.º</th>
                    <th className="py-3 px-3">Variable / Indicador de Logro</th>
                    <th className="py-3 px-3 text-center w-24">Cumple (Sí)</th>
                    <th className="py-3 px-3 text-center w-24">Cumple (No)</th>
                    <th className="py-3 pl-3 min-w-[200px]">Observaciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE3DF] dark:divide-[#263B32]">
                  {activeTemplate.indicators.map((ind) => {
                    const rowState = activeRows[ind.number] ?? { status: null, observation: '' };
                    return (
                      <tr key={ind.number} className="align-top">
                        <td className="py-3.5 pr-3 text-xs font-mono font-semibold text-[#4A5D55] dark:text-[#A5B8B0] tabular-nums">
                          {ind.number}
                        </td>
                        <td className="py-3.5 px-3">
                          <p className="text-sm font-semibold text-[#14241E] dark:text-[#EDF4F0]">{ind.label}</p>
                          <p className="text-xs text-[#4A5D55] dark:text-[#A5B8B0] mt-0.5 leading-relaxed">
                            {ind.criterion}
                          </p>
                        </td>
                        <td className="py-3.5 px-3 text-center">
                          <button
                            type="button"
                            aria-label={`Indicador ${ind.number} cumple sí`}
                            onClick={() =>
                              updateRowState(ind.number, { status: rowState.status === 'si' ? null : 'si' })
                            }
                            className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors cursor-pointer ${
                              rowState.status === 'si'
                                ? 'bg-[#2B7A0B] text-white border-[#2B7A0B] dark:bg-[#2F850C] dark:border-[#4EA82A]'
                                : 'bg-[#F7F9F8] dark:bg-[#0E1915] text-[#4A5D55] dark:text-[#A5B8B0] border-[#DCE3DF] dark:border-[#263B32]'
                            }`}
                          >
                            Sí
                          </button>
                        </td>
                        <td className="py-3.5 px-3 text-center">
                          <button
                            type="button"
                            aria-label={`Indicador ${ind.number} cumple no`}
                            onClick={() =>
                              updateRowState(ind.number, { status: rowState.status === 'no' ? null : 'no' })
                            }
                            className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors cursor-pointer ${
                              rowState.status === 'no'
                                ? 'bg-[#DC2626] text-white border-[#DC2626]'
                                : 'bg-[#F7F9F8] dark:bg-[#0E1915] text-[#4A5D55] dark:text-[#A5B8B0] border-[#DCE3DF] dark:border-[#263B32]'
                            }`}
                          >
                            No
                          </button>
                        </td>
                        <td className="py-3.5 pl-3">
                          <input
                            type="text"
                            placeholder="Observaciones del evaluador..."
                            value={rowState.observation}
                            onChange={(e) => updateRowState(ind.number, { observation: e.target.value })}
                            className="w-full px-2.5 py-1.5 text-xs rounded-md border border-[#DCE3DF] dark:border-[#263B32] bg-[#F7F9F8] dark:bg-[#0E1915] text-[#14241E] dark:text-[#EDF4F0]"
                          />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Tally + Official Source Footer */}
            <div className="pt-4 border-t border-[#DCE3DF] dark:border-[#263B32] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
              <p className="font-mono text-[#14241E] dark:text-[#EDF4F0] tabular-nums">
                Indicadores verificados: <span className="font-semibold">{evaluatedCount}</span> /{' '}
                {activeTemplate.indicators.length} · Cumplen: <span className="font-semibold text-[#2B7A0B] dark:text-[#6CD440]">{approvedCount}</span>
              </p>
              <div className="flex flex-wrap items-center gap-4 no-print">
                <a
                  href="https://portal.senasofiaplus.edu.co/docs/14.1_Instrumento_Evaluacion.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#00324D] dark:text-[#7CC4E8] hover:underline inline-flex items-center gap-1"
                >
                  Plantilla oficial SOFÍA Plus
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href="https://zajuna.sena.edu.co/Repositorio/Titulada/institution/SENA/Transversales/Induccion/Contenido/DocArtic/IND1/Guia_aprendizaje_IND1.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#00324D] dark:text-[#7CC4E8] hover:underline inline-flex items-center gap-1"
                >
                  Guía Inducción GFPI-F-135 (Zajuna)
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Crossword Grid (7 cols) */}
          <div className="lg:col-span-7 bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#DCE3DF] dark:border-[#263B32]">
              <div>
                <p className="text-xs font-mono text-[#2B7A0B] dark:text-[#6CD440]">
                  Anexo GFPI-F-135 · Evidencia AA3-EV01
                </p>
                <h3 className="text-lg font-semibold text-[#14241E] dark:text-[#EDF4F0]">
                  Crucigrama de Términos Fundamentales SENA
                </h3>
              </div>
              <p className="text-xs font-mono text-[#4A5D55] dark:text-[#A5B8B0] tabular-nums">
                Palabras completas: <span className="font-semibold text-[#14241E] dark:text-[#EDF4F0]">{completedWordsCount}</span> / {CROSSWORD_ENTRIES.length}
              </p>
            </div>

            {/* Active Clue Banner */}
            <div className="p-3.5 rounded-lg bg-[#EEF2F0] dark:bg-[#1A2B24] border border-[#DCE3DF] dark:border-[#263B32] flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-mono font-semibold text-[#00324D] dark:text-[#7CC4E8]">
                  {selectedEntry.number}
                  {selectedEntry.direction === 'horizontal' ? ' Horizontal' : ' Vertical'} ({selectedEntry.answer.length} letras)
                </p>
                <p className="text-sm text-[#14241E] dark:text-[#EDF4F0] mt-0.5">{selectedEntry.clue}</p>
              </div>
            </div>

            {/* 2D Grid */}
            <div className="overflow-x-auto pb-2">
              <div
                className="inline-grid gap-1 mx-auto"
                style={{
                  gridTemplateColumns: `repeat(${CROSSWORD_GRID_COLS}, minmax(0, 1fr))`
                }}
                role="grid"
                aria-label="Crucigrama de inducción SENA"
              >
                {Array.from({ length: CROSSWORD_GRID_ROWS * CROSSWORD_GRID_COLS }).map((_, idx) => {
                  const row = Math.floor(idx / CROSSWORD_GRID_COLS);
                  const col = idx % CROSSWORD_GRID_COLS;
                  const key = `${row},${col}`;
                  const meta = cellMap.get(key);

                  if (!meta) {
                    return <div key={key} className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true" />;
                  }

                  const value = inputs[key] ?? '';
                  const isActiveWordCell = activeEntryCells.has(key);
                  const isCorrect = checked && value === meta.solution;
                  const isWrong = checked && value !== '' && value !== meta.solution;

                  let cellClasses =
                    'bg-white dark:bg-[#0E1915] border-[#B8C7BF] dark:border-[#345044] text-[#14241E] dark:text-[#EDF4F0]';
                  if (isCorrect) {
                    cellClasses =
                      'bg-[#ECFDF5] dark:bg-[#0E2B1E] border-[#2B7A0B] dark:border-[#4EA82A] text-[#2B7A0B] dark:text-[#6CD440]';
                  } else if (isWrong) {
                    cellClasses =
                      'bg-[#FEF2F2] dark:bg-[#321618] border-[#DC2626] dark:border-[#EF4444] text-[#DC2626] dark:text-[#F87171]';
                  } else if (isActiveWordCell) {
                    cellClasses =
                      'bg-[#E6F2F7] dark:bg-[#133240] border-[#00324D] dark:border-[#7CC4E8] text-[#14241E] dark:text-[#EDF4F0]';
                  }

                  return (
                    <div key={key} className="relative w-7 h-7 sm:w-8 sm:h-8">
                      {meta.badges.length > 0 && (
                        <span className="pointer-events-none absolute top-0.5 left-0.5 text-[8px] leading-none font-mono font-bold text-[#00324D] dark:text-[#7CC4E8]">
                          {meta.badges.join('/')}
                        </span>
                      )}
                      <input
                        ref={(el) => {
                          inputRefs.current[key] = el;
                        }}
                        type="text"
                        inputMode="text"
                        maxLength={2}
                        value={value}
                        aria-label={`Fila ${row + 1} columna ${col + 1}`}
                        onClick={() => handleCellClick(meta)}
                        onFocus={() => {
                          if (!meta.entries.some((entry) => entry.id === selectedEntryId)) {
                            setSelectedEntryId(meta.entries[0].id);
                          }
                        }}
                        onChange={(e) => handleCellChange(meta, e.target.value)}
                        onKeyDown={(e) => handleCellKeyDown(meta, e)}
                        className={`w-full h-full text-center font-mono text-xs sm:text-sm font-bold uppercase rounded-sm border focus:outline-none focus:ring-2 focus:ring-[#2B7A0B] dark:focus:ring-[#6CD440] ${cellClasses}`}
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Crossword Controls */}
            <div className="pt-4 border-t border-[#DCE3DF] dark:border-[#263B32] flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setChecked(true)}
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#2B7A0B] hover:bg-[#226108] dark:bg-[#2F850C] dark:hover:bg-[#399E10] text-white inline-flex items-center gap-1.5 cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                Verificar respuestas
              </button>
              <button
                type="button"
                onClick={handleRevealHint}
                className="px-3.5 py-2 text-xs font-medium rounded-lg border border-[#DCE3DF] dark:border-[#263B32] bg-[#F7F9F8] dark:bg-[#0E1915] text-[#14241E] dark:text-[#EDF4F0] hover:bg-[#EEF2F0] dark:hover:bg-[#1A2B24] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Lightbulb className="w-3.5 h-3.5 text-[#B45309] dark:text-[#FBBF24]" />
                Revelar letra
              </button>
              <button
                type="button"
                onClick={handleSolveAll}
                className="px-3.5 py-2 text-xs font-medium rounded-lg border border-[#DCE3DF] dark:border-[#263B32] bg-[#F7F9F8] dark:bg-[#0E1915] text-[#14241E] dark:text-[#EDF4F0] hover:bg-[#EEF2F0] dark:hover:bg-[#1A2B24] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                Ver solución
              </button>
              <button
                type="button"
                onClick={handleResetCrossword}
                className="px-3.5 py-2 text-xs font-medium rounded-lg border border-[#DCE3DF] dark:border-[#263B32] text-[#4A5D55] dark:text-[#A5B8B0] hover:text-[#14241E] dark:hover:text-[#EDF4F0] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reiniciar
              </button>
            </div>
          </div>

          {/* Clues Panel (5 cols) */}
          <div className="lg:col-span-5 bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl p-6 space-y-6">
            <div>
              <p className="text-xs font-semibold text-[#00324D] dark:text-[#7CC4E8] mb-3">
                Horizontales
              </p>
              <div className="space-y-2">
                {horizontalEntries.map((entry) => {
                  const active = entry.id === selectedEntry.id;
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => {
                        setSelectedEntryId(entry.id);
                        focusCell(entry.row, entry.col);
                      }}
                      className={`w-full text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#EEF2F0] dark:bg-[#1A2B24] border-[#2B7A0B] dark:border-[#6CD440]'
                          : 'bg-[#F7F9F8] dark:bg-[#0E1915] border-[#DCE3DF] dark:border-[#263B32] hover:bg-[#EEF2F0] dark:hover:bg-[#1A2B24]'
                      }`}
                    >
                      <span className="text-xs font-mono font-bold text-[#2B7A0B] dark:text-[#6CD440]">
                        {entry.number}H · {entry.answer.length} letras
                      </span>
                      <p className="text-xs text-[#14241E] dark:text-[#EDF4F0] mt-1 leading-relaxed">
                        {entry.clue}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#00324D] dark:text-[#7CC4E8] mb-3">
                Verticales
              </p>
              <div className="space-y-2">
                {verticalEntries.map((entry) => {
                  const active = entry.id === selectedEntry.id;
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => {
                        setSelectedEntryId(entry.id);
                        focusCell(entry.row, entry.col);
                      }}
                      className={`w-full text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#EEF2F0] dark:bg-[#1A2B24] border-[#2B7A0B] dark:border-[#6CD440]'
                          : 'bg-[#F7F9F8] dark:bg-[#0E1915] border-[#DCE3DF] dark:border-[#263B32] hover:bg-[#EEF2F0] dark:hover:bg-[#1A2B24]'
                      }`}
                    >
                      <span className="text-xs font-mono font-bold text-[#00324D] dark:text-[#7CC4E8]">
                        {entry.number}V · {entry.answer.length} letras
                      </span>
                      <p className="text-xs text-[#14241E] dark:text-[#EDF4F0] mt-1 leading-relaxed">
                        {entry.clue}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
