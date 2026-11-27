import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Building2,
  Check,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Landmark,
  MapPin,
  Search,
  X
} from 'lucide-react';
import {
  REGIONALES_SOURCE_DOC,
  SENA_REGIONALES,
  SENA_SEDES,
  type SenaRegional,
  type SenaSedeRecord
} from '../data/senaRegionalesData';

export interface RegionalCenterSelection {
  regional: SenaRegional | null;
  sede: SenaSedeRecord | null;
}

interface RegionalCenterFloatingMenuProps {
  selection: RegionalCenterSelection;
  onChange: (next: RegionalCenterSelection) => void;
}

type OpenMenuKind = 'regional' | 'center' | null;
type SedeFilterMode = 'centros' | 'todas';

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function RegionalCenterFloatingMenu({
  selection,
  onChange
}: RegionalCenterFloatingMenuProps) {
  const [openMenu, setOpenMenu] = useState<OpenMenuKind>(null);
  const [isMinimized, setIsMinimized] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sedeFilter, setSedeFilter] = useState<SedeFilterMode>('centros');
  const [showAllCountryCenters, setShowAllCountryCenters] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && openMenu) {
        setOpenMenu(null);
      }
    }
    function handleMouseDown(event: MouseEvent) {
      if (
        openMenu &&
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpenMenu(null);
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleMouseDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleMouseDown);
    };
  }, [openMenu]);

  const regionalStats = useMemo(() => {
    const counts = new Map<number, { centros: number; total: number }>();
    for (const sede of SENA_SEDES) {
      const current = counts.get(sede.regionalCode) ?? { centros: 0, total: 0 };
      current.total += 1;
      if (sede.sedeType === 'Centro de Formación' || sede.sedeType === 'Dirección General') {
        current.centros += 1;
      }
      counts.set(sede.regionalCode, current);
    }
    return counts;
  }, []);

  const filteredRegionales = useMemo(() => {
    const q = normalizeText(searchQuery);
    if (!q) return SENA_REGIONALES;
    return SENA_REGIONALES.filter((reg) => {
      const target = normalizeText(`${reg.code} ${reg.name} ${reg.departmentLabel}`);
      return target.includes(q);
    });
  }, [searchQuery]);

  const filteredSedes = useMemo(() => {
    const q = normalizeText(searchQuery);
    const useRegionalFilter = selection.regional && !showAllCountryCenters;

    return SENA_SEDES.filter((sede) => {
      if (useRegionalFilter && sede.regionalCode !== selection.regional?.code) {
        return false;
      }
      if (
        sedeFilter === 'centros' &&
        sede.sedeType !== 'Centro de Formación' &&
        sede.sedeType !== 'Dirección General'
      ) {
        return false;
      }
      if (!q) return true;
      const regionalName =
        SENA_REGIONALES.find((r) => r.code === sede.regionalCode)?.name ?? '';
      const target = normalizeText(
        `${sede.centerCode} ${sede.name} ${sede.previousName} ${sede.groupName} ${sede.municipality} ${sede.address} ${sede.sedeType} ${regionalName}`
      );
      return target.includes(q);
    });
  }, [searchQuery, selection.regional, sedeFilter, showAllCountryCenters]);

  function toggleMenu(kind: Exclude<OpenMenuKind, null>) {
    setIsMinimized(false);
    setSearchQuery('');
    setOpenMenu((prev) => (prev === kind ? null : kind));
  }

  function handleSelectRegional(reg: SenaRegional) {
    const keepsSede = selection.sede?.regionalCode === reg.code;
    onChange({
      regional: reg,
      sede: keepsSede ? selection.sede : null
    });
    setShowAllCountryCenters(false);
    setSearchQuery('');
    setOpenMenu('center');
  }

  function handleSelectSede(sede: SenaSedeRecord) {
    const reg =
      SENA_REGIONALES.find((item) => item.code === sede.regionalCode) ??
      selection.regional;
    onChange({
      regional: reg,
      sede
    });
    setSearchQuery('');
    setOpenMenu(null);
  }

  function handleClearSelection() {
    onChange({ regional: null, sede: null });
    setSearchQuery('');
    setShowAllCountryCenters(false);
  }

  return (
    <div
      ref={containerRef}
      className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5 max-w-[calc(100vw-2rem)] no-print"
      aria-label="Menú flotante de Regional y Centro de Formación SENA"
    >
      {/* Floating Popover Panel */}
      {openMenu !== null && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label={
            openMenu === 'regional'
              ? 'Seleccionar Regional SENA'
              : 'Seleccionar Centro de Formación o Sede SENA'
          }
          className="w-[min(460px,calc(100vw-2rem))] max-h-[min(560px,72vh)] flex flex-col bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl shadow-xl overflow-hidden"
        >
          {/* Popover Header */}
          <div className="px-4 py-3 border-b border-[#DCE3DF] dark:border-[#263B32] bg-[#F7F9F8] dark:bg-[#0E1915] flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold text-[#2B7A0B] dark:text-[#6CD440] uppercase tracking-wide">
                Directorio Nacional SENA · 33 Regionales + Dir. General
              </p>
              <h3 className="text-sm font-bold text-[#14241E] dark:text-[#EDF4F0]">
                {openMenu === 'regional'
                  ? 'Selecciona tu Regional SENA'
                  : selection.regional && !showAllCountryCenters
                    ? `Centros y sedes · ${selection.regional.name}`
                    : 'Centros de Formación y Sedes SENA'}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setOpenMenu(null)}
              aria-label="Cerrar menú flotante"
              className="p-1.5 rounded-lg text-[#4A5D55] dark:text-[#A5B8B0] hover:bg-[#EEF2F0] dark:hover:bg-[#1A2B24] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Menu Mode Switcher + Search */}
          <div className="p-3 border-b border-[#DCE3DF] dark:border-[#263B32] space-y-2.5">
            <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#EEF2F0] dark:bg-[#1A2B24] rounded-lg border border-[#DCE3DF] dark:border-[#263B32]">
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setOpenMenu('regional');
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  openMenu === 'regional'
                    ? 'bg-white dark:bg-[#233830] text-[#14241E] dark:text-[#EDF4F0] shadow-xs'
                    : 'text-[#4A5D55] dark:text-[#A5B8B0] hover:text-[#14241E] dark:hover:text-[#EDF4F0]'
                }`}
              >
                1. Regional ({SENA_REGIONALES.length})
              </button>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setOpenMenu('center');
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  openMenu === 'center'
                    ? 'bg-white dark:bg-[#233830] text-[#14241E] dark:text-[#EDF4F0] shadow-xs'
                    : 'text-[#4A5D55] dark:text-[#A5B8B0] hover:text-[#14241E] dark:hover:text-[#EDF4F0]'
                }`}
              >
                2. Centro / Sede ({SENA_SEDES.length})
              </button>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-[#6B7F76] dark:text-[#8CA198] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  openMenu === 'regional'
                    ? 'Buscar regional por nombre o código (ej. 11, Antioquia)...'
                    : 'Buscar centro, código, municipio o dirección...'
                }
                className="w-full pl-9 pr-8 py-2 text-xs bg-[#F7F9F8] dark:bg-[#0E1915] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg text-[#14241E] dark:text-[#EDF4F0] placeholder:text-[#6B7F76] dark:placeholder:text-[#7C9188] focus:outline-none focus:ring-2 focus:ring-[#2B7A0B]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B7F76] hover:text-[#14241E] dark:hover:text-[#EDF4F0] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {openMenu === 'center' && (
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <div className="inline-flex items-center gap-1 p-0.5 bg-[#EEF2F0] dark:bg-[#1A2B24] rounded-md border border-[#DCE3DF] dark:border-[#263B32]">
                  <button
                    type="button"
                    onClick={() => setSedeFilter('centros')}
                    className={`px-2.5 py-1 font-medium rounded-xs transition-colors cursor-pointer ${
                      sedeFilter === 'centros'
                        ? 'bg-white dark:bg-[#233830] text-[#14241E] dark:text-[#EDF4F0]'
                        : 'text-[#4A5D55] dark:text-[#A5B8B0]'
                    }`}
                  >
                    Centros de Formación
                  </button>
                  <button
                    type="button"
                    onClick={() => setSedeFilter('todas')}
                    className={`px-2.5 py-1 font-medium rounded-xs transition-colors cursor-pointer ${
                      sedeFilter === 'todas'
                        ? 'bg-white dark:bg-[#233830] text-[#14241E] dark:text-[#EDF4F0]'
                        : 'text-[#4A5D55] dark:text-[#A5B8B0]'
                    }`}
                  >
                    Todas (incl. Subsedes y SPE)
                  </button>
                </div>

                {selection.regional && (
                  <button
                    type="button"
                    onClick={() => setShowAllCountryCenters((prev) => !prev)}
                    className="font-medium text-[#00324D] dark:text-[#7CC4E8] hover:underline cursor-pointer"
                  >
                    {showAllCountryCenters
                      ? `Filtrar por ${selection.regional.name}`
                      : 'Ver todo el país'}
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Scrollable Options List */}
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {openMenu === 'regional' &&
              (filteredRegionales.length === 0 ? (
                <p className="p-4 text-xs text-center text-[#4A5D55] dark:text-[#A5B8B0]">
                  No se encontraron regionales que coincidan con «{searchQuery}».
                </p>
              ) : (
                filteredRegionales.map((reg) => {
                  const isSelected = selection.regional?.code === reg.code;
                  const stats = regionalStats.get(reg.code) ?? { centros: 0, total: 0 };
                  return (
                    <button
                      key={reg.code}
                      type="button"
                      onClick={() => handleSelectRegional(reg)}
                      className={`w-full text-left px-3 py-2.5 rounded-lg border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                        isSelected
                          ? 'bg-[#ECFDF5] dark:bg-[#0E2B1E] border-[#2B7A0B] dark:border-[#4EA82A]'
                          : 'bg-white dark:bg-[#13201B] border-transparent hover:bg-[#F7F9F8] dark:hover:bg-[#1A2B24]'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#14241E] dark:text-[#EDF4F0] truncate">
                          <span className="font-mono text-[#2B7A0B] dark:text-[#6CD440] tabular-nums mr-1.5">
                            [{String(reg.code).padStart(2, '0')}]
                          </span>
                          {reg.name}
                        </p>
                        <p className="text-[11px] text-[#4A5D55] dark:text-[#A5B8B0] mt-0.5">
                          {reg.departmentLabel} · {stats.centros}{' '}
                          {stats.centros === 1 ? 'centro' : 'centros'} · {stats.total} sedes
                        </p>
                      </div>
                      {isSelected && (
                        <Check className="w-4 h-4 text-[#2B7A0B] dark:text-[#6CD440] shrink-0" />
                      )}
                    </button>
                  );
                })
              ))}

            {openMenu === 'center' &&
              (filteredSedes.length === 0 ? (
                <p className="p-4 text-xs text-center text-[#4A5D55] dark:text-[#A5B8B0]">
                  No hay sedes que coincidan con el filtro actual. Prueba activar «Todas» o «Ver todo el país».
                </p>
              ) : (
                filteredSedes.map((sede) => {
                  const isSelected = selection.sede?.id === sede.id;
                  const reg = SENA_REGIONALES.find((r) => r.code === sede.regionalCode);
                  return (
                    <button
                      key={sede.id}
                      type="button"
                      onClick={() => handleSelectSede(sede)}
                      className={`w-full text-left px-3 py-2.5 rounded-lg border transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                        isSelected
                          ? 'bg-[#ECFDF5] dark:bg-[#0E2B1E] border-[#2B7A0B] dark:border-[#4EA82A]'
                          : 'bg-white dark:bg-[#13201B] border-transparent hover:bg-[#F7F9F8] dark:hover:bg-[#1A2B24]'
                      }`}
                    >
                      <div className="min-w-0 space-y-0.5">
                        <p className="text-[11px] font-mono text-[#00324D] dark:text-[#7CC4E8] tabular-nums">
                          Cód. {sede.centerCode} · {sede.sedeType}
                          {(!selection.regional || showAllCountryCenters) && reg
                            ? ` · ${reg.name}`
                            : ''}
                        </p>
                        <p className="text-xs font-semibold text-[#14241E] dark:text-[#EDF4F0] leading-snug">
                          {sede.name}
                        </p>
                        <p className="text-[11px] text-[#4A5D55] dark:text-[#A5B8B0] leading-snug">
                          {sede.municipality} · {sede.address}
                        </p>
                        {sede.note && (
                          <p className="text-[10px] text-[#B45309] dark:text-[#FBBF24]">
                            {sede.note}
                          </p>
                        )}
                      </div>
                      {isSelected && (
                        <Check className="w-4 h-4 text-[#2B7A0B] dark:text-[#6CD440] shrink-0 mt-0.5" />
                      )}
                    </button>
                  );
                })
              ))}
          </div>

          {/* Active Selection Details & PDF Reference Footer */}
          <div className="px-4 py-2.5 border-t border-[#DCE3DF] dark:border-[#263B32] bg-[#F7F9F8] dark:bg-[#0E1915] flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <div className="min-w-0 flex-1">
              {selection.sede ? (
                <p className="text-[#14241E] dark:text-[#EDF4F0] truncate">
                  <span className="font-semibold">Seleccionado:</span> {selection.sede.municipality} ·{' '}
                  {selection.sede.address}
                </p>
              ) : selection.regional ? (
                <p className="text-[#4A5D55] dark:text-[#A5B8B0] truncate">
                  Regional {selection.regional.name} · Ahora selecciona tu centro o sede.
                </p>
              ) : (
                <p className="text-[#4A5D55] dark:text-[#A5B8B0]">
                  Elige una Regional y un Centro de Formación para asociarlos a la jornada.
                </p>
              )}
            </div>
            <div className="flex items-center gap-3 shrink-0">
              {(selection.regional || selection.sede) && (
                <button
                  type="button"
                  onClick={handleClearSelection}
                  className="font-medium text-[#DC2626] dark:text-[#F87171] hover:underline cursor-pointer"
                >
                  Limpiar
                </button>
              )}
              <a
                href={REGIONALES_SOURCE_DOC.pdfHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#00324D] dark:text-[#7CC4E8] hover:underline"
              >
                Tabla PDF
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Floating Menu Action Bar */}
      <div className="flex items-center gap-2 p-1.5 bg-white/95 dark:bg-[#13201B]/95 backdrop-blur-xs border border-[#DCE3DF] dark:border-[#263B32] rounded-xl shadow-lg">
        {isMinimized ? (
          <button
            type="button"
            onClick={() => setIsMinimized(false)}
            className="px-3 py-2 text-xs font-semibold text-[#14241E] dark:text-[#EDF4F0] hover:bg-[#EEF2F0] dark:hover:bg-[#1A2B24] rounded-lg inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
            aria-label="Expandir menú de Regional y Centro SENA"
          >
            <MapPin className="w-4 h-4 text-[#2B7A0B] dark:text-[#6CD440] shrink-0" />
            <span>
              {selection.sede
                ? `${selection.regional?.name ?? 'SENA'} · ${selection.sede.centerCode}`
                : selection.regional
                  ? `Reg. ${selection.regional.name}`
                  : 'Regional y Centro'}
            </span>
            <ChevronUp className="w-3.5 h-3.5 text-[#4A5D55] dark:text-[#A5B8B0]" />
          </button>
        ) : (
          <>
            {/* Floating Menu Button 1: Regional */}
            <button
              type="button"
              onClick={() => toggleMenu('regional')}
              aria-expanded={openMenu === 'regional'}
              className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                openMenu === 'regional'
                  ? 'bg-[#2B7A0B] text-white border-[#2B7A0B]'
                  : selection.regional
                    ? 'bg-[#ECFDF5] dark:bg-[#0E2B1E] text-[#14241E] dark:text-[#EDF4F0] border-[#2B7A0B]/40 dark:border-[#4EA82A]/50 hover:bg-[#DCFCE7] dark:hover:bg-[#143B2A]'
                    : 'bg-[#F7F9F8] dark:bg-[#0E1915] text-[#14241E] dark:text-[#EDF4F0] border-[#DCE3DF] dark:border-[#263B32] hover:bg-[#EEF2F0] dark:hover:bg-[#1A2B24]'
              }`}
            >
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span className="max-w-[140px] truncate">
                {selection.regional
                  ? `Reg. ${selection.regional.code} · ${selection.regional.name}`
                  : 'Regional SENA'}
              </span>
              <ChevronUp
                className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                  openMenu === 'regional' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {/* Floating Menu Button 2: Centro de Formación */}
            <button
              type="button"
              onClick={() => toggleMenu('center')}
              aria-expanded={openMenu === 'center'}
              className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                openMenu === 'center'
                  ? 'bg-[#00324D] dark:bg-[#0E4D6E] text-white border-[#00324D] dark:border-[#1B6A94]'
                  : selection.sede
                    ? 'bg-[#EEF2F0] dark:bg-[#1A2B24] text-[#14241E] dark:text-[#EDF4F0] border-[#00324D]/40 dark:border-[#7CC4E8]/50 hover:bg-[#E2E8E5] dark:hover:bg-[#233830]'
                    : 'bg-[#F7F9F8] dark:bg-[#0E1915] text-[#14241E] dark:text-[#EDF4F0] border-[#DCE3DF] dark:border-[#263B32] hover:bg-[#EEF2F0] dark:hover:bg-[#1A2B24]'
              }`}
            >
              {selection.sede ? (
                <Landmark className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <Building2 className="w-3.5 h-3.5 shrink-0" />
              )}
              <span className="max-w-[170px] truncate">
                {selection.sede
                  ? `${selection.sede.centerCode} · ${selection.sede.name}`
                  : 'Centro de Formación'}
              </span>
              <ChevronUp
                className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                  openMenu === 'center' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {/* Minimize Floating Dock Button */}
            <button
              type="button"
              onClick={() => {
                setOpenMenu(null);
                setIsMinimized(true);
              }}
              aria-label="Minimizar menú flotante"
              title="Minimizar menú flotante"
              className="p-2 text-[#4A5D55] dark:text-[#A5B8B0] hover:text-[#14241E] dark:hover:text-[#EDF4F0] hover:bg-[#EEF2F0] dark:hover:bg-[#1A2B24] rounded-lg transition-colors cursor-pointer"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
