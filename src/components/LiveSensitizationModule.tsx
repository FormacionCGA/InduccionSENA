import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  Radio,
  Users,
  Copy,
  Check,
  Send,
  Eye,
  RotateCcw,
  PlusCircle,
  MessageSquareText
} from 'lucide-react';
import { SENSITIZATION_PROMPTS } from '../data/senaData';

interface LiveOption {
  id: string;
  label: string;
}

interface LivePrompt {
  id: string;
  axis: string;
  title: string;
  scenario: string;
  question: string;
  options: LiveOption[];
  normativeReflection: string;
  discussionPrompt: string;
}

interface ReflectionItem {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

interface ParticipantInfo {
  id: string;
  name: string;
  role: 'instructor' | 'apprentice';
}

interface RoomState {
  code: string;
  ficha: string;
  instructorName: string;
  phase: 'waiting' | 'voting' | 'revealed';
  promptIndex: number;
  isCustomPrompt: boolean;
  activePrompt: LivePrompt;
  voteCounts: Record<string, number>;
  totalVotes: number;
  reflections: ReflectionItem[];
  participantsCount: number;
  participants: ParticipantInfo[];
}

export function LiveSensitizationModule({ initialFicha }: { initialFicha?: string }) {
  const initialQueryRoom =
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search).get('sala')?.toUpperCase().trim() || ''
      : '';

  const [role, setRole] = useState<'instructor' | 'apprentice'>(
    initialQueryRoom ? 'apprentice' : 'instructor'
  );
  const [roomCodeInput, setRoomCodeInput] = useState(initialQueryRoom || 'SENA01');
  const [fichaInput, setFichaInput] = useState(initialFicha || '2994180');
  const [personName, setPersonName] = useState(
    initialQueryRoom ? '' : 'Instructor de Inducción'
  );

  useEffect(() => {
    if (initialFicha) {
      setFichaInput(initialFicha);
    }
  }, [initialFicha]);

  const [wsStatus, setWsStatus] = useState<'connecting' | 'connected' | 'disconnected'>('connecting');
  const [roomState, setRoomState] = useState<RoomState | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [myVote, setMyVote] = useState<string | null>(null);
  const [reflectionInput, setReflectionInput] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);

  const [showCustomBuilder, setShowCustomBuilder] = useState(false);
  const [customTitle, setCustomTitle] = useState('');
  const [customScenario, setCustomScenario] = useState('');
  const [customQuestion, setCustomQuestion] = useState('');
  const [customOptA, setCustomOptA] = useState('');
  const [customOptB, setCustomOptB] = useState('');
  const [customOptC, setCustomOptC] = useState('');
  const [customReflection, setCustomReflection] = useState('');

  const wsRef = useRef<WebSocket | null>(null);
  const participantIdRef = useRef<string>(
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID()
      : `p-${Math.random().toString(36).slice(2, 10)}`
  );
  const lastPromptIdRef = useRef<string | null>(null);
  const activeSessionRef = useRef<{
    joined: boolean;
    code: string;
    role: 'instructor' | 'apprentice';
    name: string;
    ficha: string;
  }>({
    joined: true,
    code: initialQueryRoom || 'SENA01',
    role: initialQueryRoom ? 'apprentice' : 'instructor',
    name: initialQueryRoom ? 'Aprendiz SENA' : 'Instructor de Inducción',
    ficha: '2994180'
  });

  useEffect(() => {
    let isUnmounted = false;
    let reconnectTimer: number | undefined;

    function connect() {
      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const socket = new WebSocket(`${protocol}//${window.location.host}/ws`);
      wsRef.current = socket;
      setWsStatus('connecting');

      socket.onopen = () => {
        if (isUnmounted) return;
        setWsStatus('connected');
        setErrorMessage(null);
        const session = activeSessionRef.current;
        if (session.joined) {
          socket.send(
            JSON.stringify({
              type: 'room:join',
              payload: {
                code: session.code,
                name: session.name,
                role: session.role,
                participantId: participantIdRef.current
              }
            })
          );
        }
      };

      socket.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data);
          if (msg.type === 'room:state') {
            const nextState = msg.payload as RoomState;
            setRoomState(nextState);
            setErrorMessage(null);
            if (lastPromptIdRef.current !== nextState.activePrompt.id) {
              lastPromptIdRef.current = nextState.activePrompt.id;
              setMyVote(null);
            }
          } else if (msg.type === 'room:error') {
            setErrorMessage(msg.payload?.message || 'No fue posible unirse a la sala.');
          }
        } catch {
          // Ignore malformed server payload
        }
      };

      socket.onclose = () => {
        if (isUnmounted) return;
        setWsStatus('disconnected');
        reconnectTimer = window.setTimeout(connect, 2000);
      };
    }

    connect();

    return () => {
      isUnmounted = true;
      if (reconnectTimer) window.clearTimeout(reconnectTimer);
      wsRef.current?.close();
    };
  }, []);

  function sendWs(type: string, payload: Record<string, unknown>) {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ type, payload }));
    }
  }

  function handleCreateRoom(e: FormEvent) {
    e.preventDefault();
    const cleanCode = roomCodeInput.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8) || 'SENA01';
    const cleanName = personName.trim() || 'Instructor SENA';
    const cleanFicha = fichaInput.trim() || '2994180';

    setRoomCodeInput(cleanCode);
    activeSessionRef.current = {
      joined: true,
      code: cleanCode,
      role: 'instructor',
      name: cleanName,
      ficha: cleanFicha
    };
    sendWs('room:create', {
      code: cleanCode,
      ficha: cleanFicha,
      instructorName: cleanName,
      participantId: participantIdRef.current
    });
  }

  function handleJoinRoom(e: FormEvent) {
    e.preventDefault();
    const cleanCode = roomCodeInput.toUpperCase().trim();
    const cleanName = personName.trim() || 'Aprendiz SENA';
    if (!cleanCode) return;

    activeSessionRef.current = {
      joined: true,
      code: cleanCode,
      role,
      name: cleanName,
      ficha: fichaInput
    };
    sendWs('room:join', {
      code: cleanCode,
      name: cleanName,
      role,
      participantId: participantIdRef.current
    });
  }

  function handleRoleSwitch(nextRole: 'instructor' | 'apprentice') {
    setRole(nextRole);
    const defaultName =
      nextRole === 'instructor'
        ? personName.trim() || 'Instructor de Inducción'
        : personName === 'Instructor de Inducción'
        ? ''
        : personName;
    if (nextRole === 'apprentice' && personName === 'Instructor de Inducción') {
      setPersonName('');
    } else if (nextRole === 'instructor' && !personName.trim()) {
      setPersonName('Instructor de Inducción');
    }

    const activeCode = roomState?.code || roomCodeInput.toUpperCase().trim() || 'SENA01';
    activeSessionRef.current = {
      joined: true,
      code: activeCode,
      role: nextRole,
      name: defaultName || (nextRole === 'instructor' ? 'Instructor SENA' : 'Aprendiz SENA'),
      ficha: fichaInput
    };
    sendWs('room:join', {
      code: activeCode,
      name: activeSessionRef.current.name,
      role: nextRole,
      participantId: participantIdRef.current
    });
  }

  function handleVote(optionId: string) {
    if (!roomState || roomState.phase !== 'voting') return;
    setMyVote(optionId);
    sendWs('apprentice:vote', { optionId });
  }

  function handleSendReflection(e: FormEvent) {
    e.preventDefault();
    const text = reflectionInput.trim();
    if (!text) return;
    const author =
      personName.trim() || (role === 'instructor' ? 'Instructor SENA' : 'Aprendiz SENA');
    const id = `${participantIdRef.current}-${Date.now()}`;
    sendWs('apprentice:reflect', { id, author, text });
    setReflectionInput('');
  }

  function handleCopyInviteLink() {
    const code = roomState?.code || roomCodeInput || 'SENA01';
    const url = `${window.location.origin}/?sala=${encodeURIComponent(code)}#en-vivo`;
    navigator.clipboard?.writeText(url).then(() => {
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2500);
    });
  }

  function handlePublishCustomPrompt(e: FormEvent) {
    e.preventDefault();
    const options = [customOptA, customOptB, customOptC].map((o) => o.trim()).filter(Boolean);
    if (!customQuestion.trim() || options.length < 2) return;
    sendWs('instructor:custom_prompt', {
      title: customTitle.trim() || 'Caso en Vivo del Instructor',
      scenario: customScenario.trim(),
      question: customQuestion.trim(),
      options,
      normativeReflection: customReflection.trim()
    });
    setShowCustomBuilder(false);
    setCustomTitle('');
    setCustomScenario('');
    setCustomQuestion('');
    setCustomOptA('');
    setCustomOptB('');
    setCustomOptC('');
    setCustomReflection('');
  }

  const activePrompt = roomState?.activePrompt ?? SENSITIZATION_PROMPTS[0];
  const totalVotes = roomState?.totalVotes ?? 0;

  return (
    <section id="en-vivo" className="max-w-6xl mx-auto px-6 py-12" aria-labelledby="envivo-heading">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DCE3DF] dark:border-[#263B32]">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-medium text-[#2B7A0B] dark:text-[#6CD440] mb-2">
            <span>Módulo 04 · Ambiente de aprendizaje Sincrónico</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[#4A5D55] dark:text-[#A5B8B0]">
              <span
                className={`w-2 h-2 rounded-full ${
                  wsStatus === 'connected'
                    ? 'bg-[#2B7A0B] dark:bg-[#6CD440]'
                    : wsStatus === 'connecting'
                    ? 'bg-[#D97706]'
                    : 'bg-[#DC2626]'
                }`}
              />
              {wsStatus === 'connected'
                ? `En línea · ${roomState?.participantsCount ?? 0} en sala`
                : wsStatus === 'connecting'
                ? 'Conectando...'
                : 'Reconectando...'}
            </span>
          </div>
          <h2 id="envivo-heading" className="text-3xl font-bold text-[#14241E] dark:text-[#EDF4F0] tracking-tight">
            Sensibilización en Tiempo Real
          </h2>
          <p className="mt-2 text-base text-[#4A5D55] dark:text-[#A5B8B0] leading-relaxed">
            Conecta el proyector del instructor con los dispositivos de los aprendices para debatir dilemas éticos, votar decisiones del reglamento y construir compromisos colectivos en vivo.
          </p>
        </div>

        {/* Role Switch */}
        <div className="inline-flex items-center gap-1 p-1 bg-[#EEF2F0] dark:bg-[#1A2B24] rounded-lg border border-[#DCE3DF] dark:border-[#263B32] shrink-0">
          <button
            type="button"
            onClick={() => handleRoleSwitch('instructor')}
            className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              role === 'instructor'
                ? 'bg-white dark:bg-[#233830] text-[#14241E] dark:text-[#EDF4F0] shadow-xs'
                : 'text-[#4A5D55] dark:text-[#A5B8B0] hover:text-[#14241E] dark:hover:text-[#EDF4F0]'
            }`}
          >
            Vista Instructor (Proyector)
          </button>
          <button
            type="button"
            onClick={() => handleRoleSwitch('apprentice')}
            className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              role === 'apprentice'
                ? 'bg-white dark:bg-[#233830] text-[#14241E] dark:text-[#EDF4F0] shadow-xs'
                : 'text-[#4A5D55] dark:text-[#A5B8B0] hover:text-[#14241E] dark:hover:text-[#EDF4F0]'
            }`}
          >
            Vista Aprendiz (Participante)
          </button>
        </div>
      </div>

      {/* Connection / Room Bar */}
      <div className="mt-6 bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl p-5">
        {role === 'instructor' ? (
          <form onSubmit={handleCreateRoom} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-3">
              <label htmlFor="inst-room" className="block text-xs font-medium text-[#4A5D55] dark:text-[#A5B8B0] mb-1">
                Código de sala
              </label>
              <input
                id="inst-room"
                type="text"
                value={roomCodeInput}
                onChange={(e) => setRoomCodeInput(e.target.value.toUpperCase())}
                maxLength={8}
                className="w-full px-3 py-2 text-sm font-mono uppercase bg-[#F7F9F8] dark:bg-[#0E1915] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg text-[#14241E] dark:text-[#EDF4F0]"
              />
            </div>
            <div className="md:col-span-2">
              <label htmlFor="inst-ficha" className="block text-xs font-medium text-[#4A5D55] dark:text-[#A5B8B0] mb-1">
                Ficha
              </label>
              <input
                id="inst-ficha"
                type="text"
                value={fichaInput}
                onChange={(e) => setFichaInput(e.target.value)}
                className="w-full px-3 py-2 text-sm font-mono bg-[#F7F9F8] dark:bg-[#0E1915] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg text-[#14241E] dark:text-[#EDF4F0]"
              />
            </div>
            <div className="md:col-span-3">
              <label htmlFor="inst-name" className="block text-xs font-medium text-[#4A5D55] dark:text-[#A5B8B0] mb-1">
                Nombre del instructor
              </label>
              <input
                id="inst-name"
                type="text"
                value={personName}
                onChange={(e) => setPersonName(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-[#F7F9F8] dark:bg-[#0E1915] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg text-[#14241E] dark:text-[#EDF4F0]"
              />
            </div>
            <div className="md:col-span-4 flex flex-wrap items-center gap-2">
              <button
                type="submit"
                className="px-4 py-2 text-sm font-semibold text-white bg-[#2B7A0B] hover:bg-[#226108] dark:bg-[#2F850C] dark:hover:bg-[#399E10] rounded-lg cursor-pointer whitespace-nowrap"
              >
                Abrir / Actualizar sala
              </button>
              <button
                type="button"
                onClick={handleCopyInviteLink}
                className="px-3.5 py-2 text-sm font-medium text-[#14241E] dark:text-[#EDF4F0] bg-[#F7F9F8] dark:bg-[#0E1915] border border-[#DCE3DF] dark:border-[#263B32] hover:bg-[#EEF2F0] dark:hover:bg-[#1A2B24] rounded-lg inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                {copiedLink ? <Check className="w-4 h-4 text-[#2B7A0B] dark:text-[#6CD440]" /> : <Copy className="w-4 h-4" />}
                {copiedLink ? 'Enlace copiado' : 'Copiar enlace'}
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleJoinRoom} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-3">
              <label htmlFor="app-room" className="block text-xs font-medium text-[#4A5D55] dark:text-[#A5B8B0] mb-1">
                Código de sala del instructor
              </label>
              <input
                id="app-room"
                type="text"
                value={roomCodeInput}
                onChange={(e) => setRoomCodeInput(e.target.value.toUpperCase())}
                placeholder="Ej. SENA01"
                className="w-full px-3 py-2 text-sm font-mono uppercase bg-[#F7F9F8] dark:bg-[#0E1915] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg text-[#14241E] dark:text-[#EDF4F0]"
              />
            </div>
            <div className="md:col-span-6">
              <label htmlFor="app-name" className="block text-xs font-medium text-[#4A5D55] dark:text-[#A5B8B0] mb-1">
                Tu nombre completo
              </label>
              <input
                id="app-name"
                type="text"
                value={personName}
                onChange={(e) => setPersonName(e.target.value)}
                placeholder="Ingresa tu nombre para participar en vivo"
                className="w-full px-3 py-2 text-sm bg-[#F7F9F8] dark:bg-[#0E1915] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg text-[#14241E] dark:text-[#EDF4F0] placeholder:text-[#6B7F76] dark:placeholder:text-[#7C9188]"
              />
            </div>
            <div className="md:col-span-3">
              <button
                type="submit"
                className="w-full px-4 py-2 text-sm font-semibold text-white bg-[#00324D] hover:bg-[#002438] dark:bg-[#0E4D6E] dark:hover:bg-[#136089] rounded-lg cursor-pointer"
              >
                Conectar a la sala
              </button>
            </div>
          </form>
        )}

        {errorMessage && (
          <p className="mt-3 text-xs font-medium text-[#DC2626] dark:text-[#F87171]" role="alert">
            {errorMessage}
          </p>
        )}
      </div>

      {/* Main Live Stage + Control/Wall Split */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Stage (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl p-6 lg:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#DCE3DF] dark:border-[#263B32]">
              <div className="text-xs text-[#4A5D55] dark:text-[#A5B8B0] flex items-center gap-2">
                <span className="font-mono font-semibold text-[#00324D] dark:text-[#7CC4E8]">
                  Sala {roomState?.code ?? roomCodeInput}
                </span>
                <span aria-hidden="true">·</span>
                <span>Ficha {roomState?.ficha ?? fichaInput}</span>
                <span aria-hidden="true">·</span>
                <span>{activePrompt.axis}</span>
              </div>
              <span className="text-xs font-semibold text-[#2B7A0B] dark:text-[#6CD440]">
                {roomState?.phase === 'revealed'
                  ? 'Reflexión revelada'
                  : roomState?.phase === 'waiting'
                  ? 'Pausa de debate'
                  : 'Votación abierta'}
              </span>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-[#14241E] dark:text-[#EDF4F0]">{activePrompt.title}</h3>
              <p className="mt-3 text-sm text-[#4A5D55] dark:text-[#A5B8B0] bg-[#F7F9F8] dark:bg-[#0E1915] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg p-4 leading-relaxed">
                {activePrompt.scenario}
              </p>
              <p className="mt-4 text-base font-semibold text-[#14241E] dark:text-[#EDF4F0]">
                {activePrompt.question}
              </p>
            </div>

            <div className="space-y-3">
              {activePrompt.options.map((option, idx) => {
                const count = roomState?.voteCounts[option.id] ?? 0;
                const pct = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
                const isMine = myVote === option.id;
                const showResults = role === 'instructor' || roomState?.phase === 'revealed' || isMine;

                return (
                  <button
                    key={option.id}
                    type="button"
                    disabled={roomState ? roomState.phase !== 'voting' : false}
                    onClick={() => handleVote(option.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-colors relative overflow-hidden ${
                      roomState?.phase === 'voting' ? 'cursor-pointer' : 'cursor-default'
                    } ${
                      isMine
                        ? 'border-[#2B7A0B] dark:border-[#6CD440] bg-[#F7F9F8] dark:bg-[#0E1915] ring-1 ring-[#2B7A0B] dark:ring-[#6CD440]'
                        : 'border-[#DCE3DF] dark:border-[#263B32] bg-white dark:bg-[#13201B] hover:bg-[#F7F9F8] dark:hover:bg-[#1A2B24]'
                    }`}
                  >
                    {showResults && (
                      <div
                        className="absolute inset-y-0 left-0 bg-[#2B7A0B]/12 dark:bg-[#6CD440]/15 transition-all duration-300"
                        style={{ width: `${pct}%` }}
                        aria-hidden="true"
                      />
                    )}
                    <div className="relative flex items-center justify-between gap-4">
                      <div className="flex items-start gap-3">
                        <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-[#EEF2F0] dark:bg-[#1A2B24] text-[#14241E] dark:text-[#EDF4F0] shrink-0 mt-0.5">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span className="text-sm font-medium text-[#14241E] dark:text-[#EDF4F0] leading-snug">
                          {option.label}
                        </span>
                      </div>
                      {showResults && (
                        <span className="font-mono text-xs font-semibold text-[#14241E] dark:text-[#EDF4F0] tabular-nums shrink-0">
                          {pct}% ({count})
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between text-xs text-[#4A5D55] dark:text-[#A5B8B0] pt-2">
              <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                <Users className="w-4 h-4 text-[#2B7A0B] dark:text-[#6CD440]" />
                {totalVotes} respuestas registradas · {roomState?.participantsCount ?? 0} conectados
              </span>
              {role === 'apprentice' && myVote && (
                <span className="text-[#2B7A0B] dark:text-[#6CD440] font-medium">Tu respuesta fue enviada en vivo</span>
              )}
            </div>

            {roomState?.phase === 'revealed' && (
              <div className="p-5 bg-[#EEF2F0] dark:bg-[#1A2B24] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl space-y-2" role="status">
                <p className="text-xs font-semibold text-[#00324D] dark:text-[#7CC4E8]">
                  Orientación Normativa y Sensibilización SENA
                </p>
                <p className="text-sm text-[#14241E] dark:text-[#EDF4F0] leading-relaxed">
                  {activePrompt.normativeReflection}
                </p>
                <p className="text-xs font-medium text-[#2B7A0B] dark:text-[#6CD440] pt-1">
                  Pregunta para el muro: {activePrompt.discussionPrompt}
                </p>
              </div>
            )}
          </div>

          {/* Instructor Control Deck */}
          {role === 'instructor' && (
            <div className="bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h4 className="text-base font-semibold text-[#14241E] dark:text-[#EDF4F0]">
                  Panel de Conducción del Instructor
                </h4>
                <button
                  type="button"
                  onClick={() => setShowCustomBuilder((v) => !v)}
                  className="text-xs font-semibold text-[#2B7A0B] dark:text-[#6CD440] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <PlusCircle className="w-4 h-4" />
                  {showCustomBuilder ? 'Cerrar caso personalizado' : 'Crear dilema en vivo'}
                </button>
              </div>

              {showCustomBuilder && (
                <form
                  onSubmit={handlePublishCustomPrompt}
                  className="p-4 bg-[#F7F9F8] dark:bg-[#0E1915] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg space-y-3"
                >
                  <input
                    type="text"
                    value={customTitle}
                    onChange={(e) => setCustomTitle(e.target.value)}
                    placeholder="Título del caso (ej. Uso del taller fuera de horario)"
                    className="w-full px-3 py-2 text-sm bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg text-[#14241E] dark:text-[#EDF4F0]"
                  />
                  <textarea
                    rows={2}
                    value={customScenario}
                    onChange={(e) => setCustomScenario(e.target.value)}
                    placeholder="Describe brevemente la situación real del ambiente..."
                    className="w-full px-3 py-2 text-sm bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg text-[#14241E] dark:text-[#EDF4F0]"
                  />
                  <input
                    type="text"
                    required
                    value={customQuestion}
                    onChange={(e) => setCustomQuestion(e.target.value)}
                    placeholder="Pregunta para votación de los aprendices *"
                    className="w-full px-3 py-2 text-sm bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg text-[#14241E] dark:text-[#EDF4F0]"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <input
                      type="text"
                      required
                      value={customOptA}
                      onChange={(e) => setCustomOptA(e.target.value)}
                      placeholder="Opción A *"
                      className="px-3 py-2 text-xs bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg text-[#14241E] dark:text-[#EDF4F0]"
                    />
                    <input
                      type="text"
                      required
                      value={customOptB}
                      onChange={(e) => setCustomOptB(e.target.value)}
                      placeholder="Opción B *"
                      className="px-3 py-2 text-xs bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg text-[#14241E] dark:text-[#EDF4F0]"
                    />
                    <input
                      type="text"
                      value={customOptC}
                      onChange={(e) => setCustomOptC(e.target.value)}
                      placeholder="Opción C (opcional)"
                      className="px-3 py-2 text-xs bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg text-[#14241E] dark:text-[#EDF4F0]"
                    />
                  </div>
                  <input
                    type="text"
                    value={customReflection}
                    onChange={(e) => setCustomReflection(e.target.value)}
                    placeholder="Reflexión normativa que se revelará al cerrar la votación"
                    className="w-full px-3 py-2 text-sm bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg text-[#14241E] dark:text-[#EDF4F0]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-semibold text-white bg-[#2B7A0B] hover:bg-[#226108] dark:bg-[#2F850C] dark:hover:bg-[#399E10] rounded-lg cursor-pointer"
                  >
                    Lanzar caso a la sala ahora
                  </button>
                </form>
              )}

              <div>
                <p className="text-xs font-medium text-[#4A5D55] dark:text-[#A5B8B0] mb-2">
                  Cambiar actividad de sensibilización proyectada
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {SENSITIZATION_PROMPTS.map((item, idx) => {
                    const active = !roomState?.isCustomPrompt && roomState?.promptIndex === idx;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => sendWs('instructor:set_prompt', { promptIndex: idx })}
                        className={`text-left p-3 rounded-lg border text-xs transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#00324D] dark:bg-[#0E4D6E] text-white border-[#00324D] dark:border-[#1B6A94]'
                            : 'bg-[#F7F9F8] dark:bg-[#0E1915] text-[#14241E] dark:text-[#EDF4F0] border-[#DCE3DF] dark:border-[#263B32] hover:bg-[#EEF2F0] dark:hover:bg-[#1A2B24]'
                        }`}
                      >
                        <p className="font-semibold truncate">{item.title}</p>
                        <p className={`mt-0.5 truncate ${active ? 'text-white/80' : 'text-[#4A5D55] dark:text-[#A5B8B0]'}`}>
                          {item.axis}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-[#DCE3DF] dark:border-[#263B32]">
                <button
                  type="button"
                  onClick={() => sendWs('instructor:set_phase', { phase: 'voting' })}
                  className="px-3.5 py-2 text-xs font-semibold text-[#14241E] dark:text-[#EDF4F0] bg-[#EEF2F0] dark:bg-[#1A2B24] hover:bg-[#DCE3DF] dark:hover:bg-[#243B32] rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Radio className="w-3.5 h-3.5 text-[#2B7A0B] dark:text-[#6CD440]" />
                  Abrir votación
                </button>
                <button
                  type="button"
                  onClick={() => sendWs('instructor:set_phase', { phase: 'revealed' })}
                  className="px-3.5 py-2 text-xs font-semibold text-white bg-[#2B7A0B] hover:bg-[#226108] dark:bg-[#2F850C] dark:hover:bg-[#399E10] rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  Revelar reflexión normativa
                </button>
                <button
                  type="button"
                  onClick={() => sendWs('instructor:reset_votes', {})}
                  className="px-3.5 py-2 text-xs font-medium text-[#4A5D55] dark:text-[#A5B8B0] border border-[#DCE3DF] dark:border-[#263B32] hover:bg-[#F7F9F8] dark:hover:bg-[#1A2B24] rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reiniciar votos
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Panel (5 cols): Live Sensitization & Commitment Wall */}
        <div className="lg:col-span-5 bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl p-6 space-y-5">
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#DCE3DF] dark:border-[#263B32]">
            <div>
              <h4 className="text-base font-semibold text-[#14241E] dark:text-[#EDF4F0] flex items-center gap-2">
                <MessageSquareText className="w-4 h-4 text-[#2B7A0B] dark:text-[#6CD440]" />
                Muro de Sensibilización en Vivo
              </h4>
              <p className="text-xs text-[#4A5D55] dark:text-[#A5B8B0] mt-0.5">
                Compromisos y reflexiones de los aprendices de la ficha
              </p>
            </div>
            {role === 'instructor' && (roomState?.reflections.length ?? 0) > 0 && (
              <button
                type="button"
                onClick={() => sendWs('instructor:clear_reflections', {})}
                className="text-xs text-[#4A5D55] dark:text-[#A5B8B0] hover:text-[#14241E] dark:hover:text-[#EDF4F0] cursor-pointer"
              >
                Limpiar muro
              </button>
            )}
          </div>

          <form onSubmit={handleSendReflection} className="space-y-2.5">
            <label htmlFor="wall-input" className="block text-xs font-medium text-[#4A5D55] dark:text-[#A5B8B0]">
              Comparte tu postura o compromiso con el grupo
            </label>
            <div className="flex gap-2">
              <input
                id="wall-input"
                type="text"
                value={reflectionInput}
                onChange={(e) => setReflectionInput(e.target.value)}
                maxLength={240}
                placeholder="Ej. Me comprometo a cuidar los equipos y respetar los acuerdos..."
                className="flex-1 px-3 py-2 text-sm bg-[#F7F9F8] dark:bg-[#0E1915] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg text-[#14241E] dark:text-[#EDF4F0] placeholder:text-[#6B7F76] dark:placeholder:text-[#7C9188]"
              />
              <button
                type="submit"
                disabled={!reflectionInput.trim()}
                aria-label="Enviar reflexión al muro"
                className="px-3.5 py-2 text-sm font-semibold text-white bg-[#2B7A0B] hover:bg-[#226108] dark:bg-[#2F850C] dark:hover:bg-[#399E10] rounded-lg disabled:opacity-40 cursor-pointer inline-flex items-center gap-1.5 shrink-0"
              >
                <Send className="w-4 h-4" />
                Enviar
              </button>
            </div>
          </form>

          <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
            {!roomState || roomState.reflections.length === 0 ? (
              <div className="p-6 bg-[#F7F9F8] dark:bg-[#0E1915] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg text-center">
                <p className="text-sm font-medium text-[#14241E] dark:text-[#EDF4F0]">
                  El muro está listo para recibir aportes
                </p>
                <p className="text-xs text-[#4A5D55] dark:text-[#A5B8B0] mt-1">
                  Las reflexiones enviadas desde cualquier dispositivo aparecerán aquí en tiempo real.
                </p>
              </div>
            ) : (
              roomState.reflections.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 bg-[#F7F9F8] dark:bg-[#0E1915] border border-[#DCE3DF] dark:border-[#263B32] rounded-lg space-y-1"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-[#4A5D55] dark:text-[#A5B8B0]">
                    <span className="font-semibold text-[#00324D] dark:text-[#7CC4E8]">{item.author}</span>
                    <span className="font-mono tabular-nums">{item.createdAt}</span>
                  </div>
                  <p className="text-sm text-[#14241E] dark:text-[#EDF4F0] leading-relaxed">{item.text}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
