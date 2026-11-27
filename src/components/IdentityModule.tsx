import { useState } from 'react';
import { Compass, ChevronRight, CheckCircle2, Music2, ShieldCheck, Clock, ExternalLink } from 'lucide-react';
import {
  IDENTITY_SYMBOLS,
  ANTHEM_STANZAS,
  INSTITUTIONAL_VALUES,
  HISTORICAL_MILESTONES,
  IDENTITY_IMAGE_URL,
  PLANIMETRIA_IMAGE_URL
} from '../data/senaData';
import { ResilientImage } from './ResilientImage';
import { SenaLogo } from './SenaLogo';
import { SenaEscudo } from './SenaEscudo';

type IdentityTab = 'simbolos' | 'himno' | 'valores' | 'historia';

export function IdentityModule() {
  const [activeTab, setActiveTab] = useState<IdentityTab>('simbolos');
  const [selectedSymbolId, setSelectedSymbolId] = useState<string>(IDENTITY_SYMBOLS[0].id);
  const [logoVariant, setLogoVariant] = useState<'official' | 'negative' | 'planimetria'>('official');
  const [selectedStanzaId, setSelectedStanzaId] = useState<string>(ANTHEM_STANZAS[0].id);
  const [selectedValueId, setSelectedValueId] = useState<string>(INSTITUTIONAL_VALUES[0].id);

  const selectedSymbol =
    IDENTITY_SYMBOLS.find((item) => item.id === selectedSymbolId) ?? IDENTITY_SYMBOLS[0];
  const selectedStanza =
    ANTHEM_STANZAS.find((item) => item.id === selectedStanzaId) ?? ANTHEM_STANZAS[0];
  const selectedValue =
    INSTITUTIONAL_VALUES.find((item) => item.id === selectedValueId) ?? INSTITUTIONAL_VALUES[0];

  const stanzaIndex = ANTHEM_STANZAS.findIndex((s) => s.id === selectedStanza.id);

  return (
    <section className="max-w-6xl mx-auto px-6 py-12" aria-labelledby="identidad-heading">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DCE3DF] dark:border-[#263B32]">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#2B7A0B] dark:text-[#6CD440] tracking-wide mb-2">
            Módulo 01 · Apropiación Institucional
          </p>
          <h2 id="identidad-heading" className="text-3xl font-bold text-[#14241E] dark:text-[#EDF4F0] tracking-tight">
            Identidad y Cultura SENA
          </h2>
          <p className="mt-2 text-base text-[#4A5D55] dark:text-[#A5B8B0] leading-relaxed">
            Explora el significado profundo de los símbolos, el himno, los valores del Código de Integridad y la trayectoria histórica que dan sentido a ser aprendiz SENA.
          </p>
        </div>

        <div
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EEF2F0] dark:bg-[#1A2B24] rounded-lg border border-[#DCE3DF] dark:border-[#263B32] shrink-0"
          role="tablist"
          aria-label="Secciones de identidad SENA"
        >
          {(
            [
              { id: 'simbolos', label: 'Símbolos' },
              { id: 'himno', label: 'Himno' },
              { id: 'valores', label: 'Valores' },
              { id: 'historia', label: 'Historia' }
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-white dark:bg-[#233830] text-[#14241E] dark:text-[#EDF4F0] shadow-xs'
                  : 'text-[#4A5D55] dark:text-[#A5B8B0] hover:text-[#14241E] dark:hover:text-[#EDF4F0]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'simbolos' && (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Stage (7 cols) */}
          <div className="lg:col-span-7 bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl p-6 lg:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#DCE3DF] dark:border-[#263B32]">
              <div>
                <p className="text-xs text-[#4A5D55] dark:text-[#A5B8B0]">
                  {selectedSymbol.category} · Explorador Interactivo
                </p>
                <h3 className="text-2xl font-semibold text-[#14241E] dark:text-[#EDF4F0] mt-1">
                  {selectedSymbol.name}
                </h3>
              </div>
              <Compass className="w-6 h-6 text-[#2B7A0B] dark:text-[#6CD440]" strokeWidth={1.75} />
            </div>

            {/* Interactive SVG Conceptual Diagram */}
            <div className="my-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-5">
                {selectedSymbol.id === 'logosimbolo' && (
                  <div className="space-y-3">
                    <div
                      className={`border rounded-lg p-6 flex flex-col items-center justify-center aspect-4/3 transition-colors ${
                        logoVariant === 'negative'
                          ? 'bg-[#00324D] border-[#00324D]'
                          : logoVariant === 'planimetria'
                            ? 'bg-white border-[#DCE3DF] dark:border-[#263B32]'
                            : 'bg-white dark:bg-[#0E1915] border-[#DCE3DF] dark:border-[#263B32]'
                      }`}
                    >
                      {logoVariant === 'planimetria' ? (
                        <ResilientImage
                          src={PLANIMETRIA_IMAGE_URL}
                          alt="Planimetría oficial y retícula proporcional del logosímbolo SENA"
                          fallbackTitle="Planimetría Logosímbolo SENA"
                          className="h-36 w-auto object-contain"
                        />
                      ) : (
                        <SenaLogo
                          variant={logoVariant}
                          className="w-36 h-auto"
                          title="Logosímbolo oficial del SENA según Manual de Identidad Visual 2024"
                        />
                      )}
                      <p
                        className={`mt-3 text-xs text-center ${
                          logoVariant === 'negative'
                            ? 'text-white/85'
                            : logoVariant === 'planimetria'
                              ? 'text-[#4A5D55]'
                              : 'text-[#4A5D55] dark:text-[#A5B8B0]'
                        }`}
                      >
                        {logoVariant === 'planimetria'
                          ? 'Planimetría · Retícula oficial (Manual pág. 14)'
                          : 'Manual de Identidad Visual · Res. 1825 de 2024'}
                      </p>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      <button
                        type="button"
                        onClick={() => setLogoVariant('official')}
                        className={`px-2 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                          logoVariant === 'official'
                            ? 'bg-[#39A900] text-white border-[#39A900]'
                            : 'bg-[#F7F9F8] dark:bg-[#0E1915] text-[#4A5D55] dark:text-[#A5B8B0] border-[#DCE3DF] dark:border-[#263B32]'
                        }`}
                      >
                        Oficial
                      </button>
                      <button
                        type="button"
                        onClick={() => setLogoVariant('negative')}
                        className={`px-2 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                          logoVariant === 'negative'
                            ? 'bg-[#00324D] text-white border-[#00324D]'
                            : 'bg-[#F7F9F8] dark:bg-[#0E1915] text-[#4A5D55] dark:text-[#A5B8B0] border-[#DCE3DF] dark:border-[#263B32]'
                        }`}
                      >
                        Negativo
                      </button>
                      <button
                        type="button"
                        onClick={() => setLogoVariant('planimetria')}
                        className={`px-2 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                          logoVariant === 'planimetria'
                            ? 'bg-[#2B7A0B] text-white border-[#2B7A0B]'
                            : 'bg-[#F7F9F8] dark:bg-[#0E1915] text-[#4A5D55] dark:text-[#A5B8B0] border-[#DCE3DF] dark:border-[#263B32]'
                        }`}
                      >
                        Planimetría
                      </button>
                    </div>
                  </div>
                )}

                {selectedSymbol.id === 'escudo' && (
                  <div className="bg-white dark:bg-[#0E1915] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg p-5 flex flex-col items-center justify-center aspect-4/3">
                    <SenaEscudo
                      className="h-44 w-auto"
                      title="Escudo oficial del SENA según el Manual de Identidad Visual 2024"
                    />
                    <p className="mt-3 text-xs text-[#4A5D55] dark:text-[#A5B8B0] text-center">
                      Caduceo (Servicios) · Engranaje (Industria) · Café (Agro)
                    </p>
                  </div>
                )}

                {selectedSymbol.id === 'bandera' && (
                  <div className="bg-[#F7F9F8] dark:bg-[#0E1915] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg p-6 flex flex-col items-center justify-center aspect-4/3">
                    <div className="w-44 h-28 bg-white border border-[#DCE3DF] rounded shadow-xs flex flex-col items-center justify-center p-2">
                      <SenaEscudo
                        className="h-20 w-auto"
                        title="Escudo oficial del SENA aplicado en la bandera institucional"
                      />
                    </div>
                    <p className="mt-4 text-xs text-[#4A5D55] dark:text-[#A5B8B0] text-center">
                      Bandera blanca con Escudo oficial (Manual pág. 17)
                    </p>
                  </div>
                )}
              </div>

              <div className="md:col-span-7 space-y-4">
                <p className="text-base text-[#14241E] dark:text-[#EDF4F0] leading-relaxed">
                  {selectedSymbol.summary}
                </p>
                <ul className="space-y-2.5 text-sm text-[#4A5D55] dark:text-[#A5B8B0]">
                  {selectedSymbol.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#2B7A0B] dark:text-[#6CD440] shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-4 p-4 bg-[#EEF2F0] dark:bg-[#1A2B24] rounded-lg border border-[#DCE3DF] dark:border-[#263B32]">
              <p className="text-xs font-semibold text-[#00324D] dark:text-[#7CC4E8] mb-1">
                Sentido para el Ambiente de aprendizaje
              </p>
              <p className="text-sm text-[#14241E] dark:text-[#EDF4F0] leading-relaxed">
                {selectedSymbol.pedagogicalMeaning}
              </p>
            </div>
          </div>

          {/* Control & Visual Deck (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl p-5">
              <p className="text-sm font-semibold text-[#14241E] dark:text-[#EDF4F0] mb-3">
                Selecciona un símbolo para explorar
              </p>
              <div className="space-y-2">
                {IDENTITY_SYMBOLS.map((sym) => {
                  const active = sym.id === selectedSymbol.id;
                  return (
                    <button
                      key={sym.id}
                      type="button"
                      onClick={() => setSelectedSymbolId(sym.id)}
                      className={`w-full text-left px-4 py-3 rounded-lg border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                        active
                          ? 'bg-[#2B7A0B] text-white border-[#2B7A0B]'
                          : 'bg-[#F7F9F8] dark:bg-[#0E1915] text-[#14241E] dark:text-[#EDF4F0] border-[#DCE3DF] dark:border-[#263B32] hover:bg-[#EEF2F0] dark:hover:bg-[#1A2B24]'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold">{sym.name}</p>
                        <p className={`text-xs mt-0.5 ${active ? 'text-white/85' : 'text-[#4A5D55] dark:text-[#A5B8B0]'}`}>
                          {sym.category}
                        </p>
                      </div>
                      <ChevronRight className="w-4 h-4 shrink-0" />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl overflow-hidden">
              <ResilientImage
                src={IDENTITY_IMAGE_URL}
                alt="Aprendiz con chaleco institucional SENA proyectado hacia el horizonte productivo del país"
                fallbackTitle="Horizonte de Formación Integral SENA"
                className="w-full aspect-4/3 object-cover object-center"
              />
              <div className="p-5">
                <p className="text-xs text-[#4A5D55] dark:text-[#A5B8B0]">Horizonte Institucional</p>
                <p className="text-sm font-semibold text-[#14241E] dark:text-[#EDF4F0] mt-1">
                  Formación Profesional Integral
                </p>
                <p className="text-sm text-[#4A5D55] dark:text-[#A5B8B0] mt-1.5 leading-relaxed">
                  El SENA forma personas integrales para la incorporación y desarrollo en actividades productivas que contribuyan al progreso social, económico y tecnológico del país.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'himno' && (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl p-6 lg:p-8">
            <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#DCE3DF] dark:border-[#263B32]">
              <div>
                <p className="text-xs text-[#4A5D55] dark:text-[#A5B8B0]">
                  Lectura Guiada · Letra de Luis Alfredo Sarmiento y música de Daniel Marles
                </p>
                <h3 className="text-2xl font-semibold text-[#14241E] dark:text-[#EDF4F0] mt-1">
                  {selectedStanza.label}
                </h3>
              </div>
              <Music2 className="w-6 h-6 text-[#2B7A0B] dark:text-[#6CD440]" strokeWidth={1.75} />
            </div>

            <div className="py-8 px-4 md:px-8 my-6 bg-[#F7F9F8] dark:bg-[#0E1915] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg text-center">
              <div className="space-y-3">
                {selectedStanza.lines.map((line, i) => (
                  <p
                    key={i}
                    className="font-display text-xl md:text-2xl font-medium text-[#14241E] dark:text-[#EDF4F0] leading-snug"
                  >
                    {line}
                  </p>
                ))}
              </div>
            </div>

            <div className="p-4 bg-[#EEF2F0] dark:bg-[#1A2B24] rounded-lg border border-[#DCE3DF] dark:border-[#263B32]">
              <p className="text-xs font-semibold text-[#00324D] dark:text-[#7CC4E8] mb-1">
                Reflexión pedagógica para la ficha
              </p>
              <p className="text-sm text-[#14241E] dark:text-[#EDF4F0] leading-relaxed">
                {selectedStanza.meaning}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4">
              <button
                type="button"
                disabled={stanzaIndex <= 0}
                onClick={() => setSelectedStanzaId(ANTHEM_STANZAS[stanzaIndex - 1].id)}
                className="px-4 py-2 text-sm font-medium rounded-lg border border-[#DCE3DF] dark:border-[#263B32] text-[#14241E] dark:text-[#EDF4F0] hover:bg-[#EEF2F0] dark:hover:bg-[#1A2B24] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                Estrofa anterior
              </button>
              <span className="text-xs font-mono tabular-nums text-[#4A5D55] dark:text-[#A5B8B0]">
                {stanzaIndex + 1} / {ANTHEM_STANZAS.length}
              </span>
              <button
                type="button"
                disabled={stanzaIndex >= ANTHEM_STANZAS.length - 1}
                onClick={() => setSelectedStanzaId(ANTHEM_STANZAS[stanzaIndex + 1].id)}
                className="px-4 py-2 text-sm font-medium rounded-lg bg-[#2B7A0B] text-white hover:bg-[#226108] dark:bg-[#2F850C] dark:hover:bg-[#399E10] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                Siguiente estrofa
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            {/* Video Oficial del Himno del SENA en YouTube */}
            <div className="bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl overflow-hidden">
              <div className="px-5 py-3.5 border-b border-[#DCE3DF] dark:border-[#263B32] flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-[#2B7A0B] dark:text-[#6CD440]">
                    Recurso Audiovisual · YouTube
                  </p>
                  <p className="text-sm font-semibold text-[#14241E] dark:text-[#EDF4F0]">
                    Himno del SENA (Video y Letra)
                  </p>
                </div>
                <a
                  href="https://www.youtube.com/watch?v=PvwEJWhSjYE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg bg-[#EEF2F0] dark:bg-[#1A2B24] text-[#00324D] dark:text-[#7CC4E8] hover:bg-[#DCE3DF] dark:hover:bg-[#243B32] transition-colors shrink-0"
                >
                  <span>Abrir en YouTube</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              <div className="aspect-video w-full bg-[#0E1915]">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/PvwEJWhSjYE"
                  title="Himno del SENA - Presentación Institucional"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>

            <div className="bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl p-5">
              <p className="text-sm font-semibold text-[#14241E] dark:text-[#EDF4F0] mb-3">
                Estructura completa del Himno
              </p>
              <div className="space-y-2">
                {ANTHEM_STANZAS.map((stanza, index) => {
                  const active = stanza.id === selectedStanza.id;
                  return (
                    <button
                      key={stanza.id}
                      type="button"
                      onClick={() => setSelectedStanzaId(stanza.id)}
                      className={`w-full text-left px-4 py-3 rounded-lg border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#00324D] dark:bg-[#0E4D6E] text-white border-[#00324D] dark:border-[#1B6A94]'
                          : 'bg-[#F7F9F8] dark:bg-[#0E1915] text-[#14241E] dark:text-[#EDF4F0] border-[#DCE3DF] dark:border-[#263B32] hover:bg-[#EEF2F0] dark:hover:bg-[#1A2B24]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold">{stanza.label}</span>
                        <span className={`text-xs font-mono tabular-nums ${active ? 'text-white/80' : 'text-[#4A5D55] dark:text-[#A5B8B0]'}`}>
                          0{index + 1}
                        </span>
                      </div>
                      <p className={`text-xs mt-1 truncate ${active ? 'text-white/85' : 'text-[#4A5D55] dark:text-[#A5B8B0]'}`}>
                        {stanza.lines[0]}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'valores' && (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl p-5">
            <div className="flex items-center justify-between gap-2 mb-3">
              <p className="text-sm font-semibold text-[#14241E] dark:text-[#EDF4F0]">
                7 Valores del Código de Integridad
              </p>
              <ShieldCheck className="w-5 h-5 text-[#2B7A0B] dark:text-[#6CD440]" strokeWidth={1.75} />
            </div>
            <div className="space-y-2">
              {INSTITUTIONAL_VALUES.map((val, idx) => {
                const active = val.id === selectedValue.id;
                return (
                  <button
                    key={val.id}
                    type="button"
                    onClick={() => setSelectedValueId(val.id)}
                    className={`w-full text-left px-4 py-2.5 rounded-lg border transition-colors flex items-center justify-between cursor-pointer ${
                      active
                        ? 'bg-[#2B7A0B] text-white border-[#2B7A0B]'
                        : 'bg-[#F7F9F8] dark:bg-[#0E1915] text-[#14241E] dark:text-[#EDF4F0] border-[#DCE3DF] dark:border-[#263B32] hover:bg-[#EEF2F0] dark:hover:bg-[#1A2B24]'
                    }`}
                  >
                    <span className="text-sm font-semibold">
                      0{idx + 1}. {val.name}
                    </span>
                    <ChevronRight className="w-4 h-4 shrink-0" />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl p-6 lg:p-8 space-y-6">
            <div>
              <p className="text-xs text-[#4A5D55] dark:text-[#A5B8B0]">Valor Institucional · Código de Integridad</p>
              <h3 className="text-2xl font-semibold text-[#14241E] dark:text-[#EDF4F0] mt-1">{selectedValue.name}</h3>
              <p className="mt-3 text-base text-[#14241E] dark:text-[#EDF4F0] leading-relaxed">
                {selectedValue.definition}
              </p>
            </div>

            <div className="p-5 bg-[#EEF2F0] dark:bg-[#1A2B24] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg">
              <p className="text-xs font-semibold text-[#00324D] dark:text-[#7CC4E8] mb-1.5">
                ¿Cómo se evidencia en el ambiente de formación?
              </p>
              <p className="text-sm text-[#14241E] dark:text-[#EDF4F0] leading-relaxed">
                {selectedValue.classroomPractice}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#DCE3DF] dark:border-[#263B32]">
              <div>
                <p className="text-xs font-semibold text-[#2B7A0B] dark:text-[#6CD440] mb-1">Misión Institucional</p>
                <p className="text-sm text-[#4A5D55] dark:text-[#A5B8B0] leading-relaxed">
                  Invertir en el desarrollo social y técnico de los trabajadores colombianos mediante formación profesional integral gratuita que impulse la productividad y el progreso social.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#00324D] dark:text-[#7CC4E8] mb-1">Principio de Convivencia</p>
                <p className="text-sm text-[#4A5D55] dark:text-[#A5B8B0] leading-relaxed">
                  La formación en el SENA articula el aprender a aprender, aprender a hacer y aprender a ser en entornos respetuosos e inclusivos.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'historia' && (
        <div className="mt-8 bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl p-6 lg:p-8">
          <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#DCE3DF] dark:border-[#263B32]">
            <div>
              <p className="text-xs text-[#4A5D55] dark:text-[#A5B8B0]">Memoria Institucional · De 1957 a la actualidad</p>
              <h3 className="text-2xl font-semibold text-[#14241E] dark:text-[#EDF4F0] mt-1">
                Hitos de la Formación Profesional en Colombia
              </h3>
            </div>
            <Clock className="w-6 h-6 text-[#2B7A0B] dark:text-[#6CD440]" strokeWidth={1.75} />
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {HISTORICAL_MILESTONES.map((item) => (
              <div key={item.year} className="p-5 bg-[#F7F9F8] dark:bg-[#0E1915] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg">
                <p className="font-mono text-2xl font-semibold text-[#2B7A0B] dark:text-[#6CD440] tabular-nums">
                  {item.year}
                </p>
                <h4 className="mt-2 text-base font-semibold text-[#14241E] dark:text-[#EDF4F0]">{item.title}</h4>
                <p className="mt-2 text-sm text-[#4A5D55] dark:text-[#A5B8B0] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
