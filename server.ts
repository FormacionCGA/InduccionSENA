import express from 'express';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { WebSocketServer, WebSocket } from 'ws';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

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

interface LiveRoom {
  code: string;
  ficha: string;
  instructorName: string;
  phase: 'waiting' | 'voting' | 'revealed';
  promptIndex: number;
  customPrompt: LivePrompt | null;
  votesByParticipant: Map<string, string>;
  reflections: ReflectionItem[];
  participants: Map<string, ParticipantInfo>;
  updatedAt: number;
}

const DEFAULT_PROMPTS: LivePrompt[] = [
  {
    id: 'sens-honestidad',
    axis: 'Ética y Honestidad Académica',
    title: 'Dilema en el cierre de evidencias',
    scenario:
      'Faltan 15 minutos para el cierre de la plataforma. Un compañero te ofrece enviarte su proyecto ya terminado para que solo cambies el nombre y no pierdas el juicio evaluativo.',
    question: '¿Qué decisión refleja mayor coherencia con tu proyecto de vida y el Reglamento del Aprendiz?',
    options: [
      { id: 'opt-1', label: 'Acepto el archivo esta vez para no atrasarme en la ficha' },
      { id: 'opt-2', label: 'No copio; entrego mi avance real y solicito plan de mejoramiento si es necesario' },
      { id: 'opt-3', label: 'Le pido solo algunas partes sin citar que vienen de su trabajo' },
      { id: 'opt-4', label: 'No envío nada y dejo el resultado pendiente sin avisar al instructor' }
    ],
    normativeReflection:
      'El plagio y la copia están prohibidos en el Reglamento del Aprendiz y vulneran el valor de la Honestidad. Es preferible entregar tu propio avance y concertar un plan de mejoramiento real que comprometer tu integridad profesional.',
    discussionPrompt: '¿Cómo impacta en una empresa contratar a alguien que aprobó sus evidencias copiando el trabajo de otros?'
  },
  {
    id: 'sens-identidad',
    axis: 'Identidad SENA y Pertenencia',
    title: 'Más allá del uniforme y el carné',
    scenario:
      'Sales del centro de formación portando tu uniforme SENA en el transporte público y presencias una discusión o ves a una persona que necesita ayuda.',
    question: '¿Qué significa portar los símbolos del SENA fuera del ambiente de aprendizaje?',
    options: [
      { id: 'opt-1', label: 'Es solo un requisito obligatorio para poder entrar por portería' },
      { id: 'opt-2', label: 'Representa la imagen ética, el respeto y la solidaridad de toda la comunidad SENA' },
      { id: 'opt-3', label: 'Fuera del centro ya no tengo relación con los valores institucionales' },
      { id: 'opt-4', label: 'Sirve únicamente para obtener descuentos en eventos' }
    ],
    normativeReflection:
      'La Identidad SENA se vive con coherencia dentro y fuera del centro: el porte del uniforme y carné simboliza respeto, lealtad institucional y responsabilidad ciudadana ante la sociedad que financia la formación pública.',
    discussionPrompt: 'Comparte en el muro en vivo una acción concreta con la que cuidarás el buen nombre de tu ficha y del SENA.'
  },
  {
    id: 'sens-ambiente',
    axis: 'Cuidado de Ambientes y Equipos',
    title: 'Responsabilidad compartida en el taller',
    scenario:
      'Al finalizar la jornada, notas que un equipo de cómputo o herramienta quedó con una falla o mal conectado por el turno anterior. Nadie más se ha dado cuenta.',
    question: '¿Cuál debe ser la reacción de un aprendiz comprometido con lo público?',
    options: [
      { id: 'opt-1', label: 'Ignorarlo para evitar que piensen que yo lo dañé' },
      { id: 'opt-2', label: 'Reportar inmediatamente la novedad al instructor para cuidar el bien público y prevenir riesgos' },
      { id: 'opt-3', label: 'Intentar repararlo sin autorización ni conocimiento técnico' },
      { id: 'opt-4', label: 'Cambiarme de puesto en silencio y dejar que el siguiente grupo lo descubra' }
    ],
    normativeReflection:
      'Los ambientes, equipos y herramientas del SENA son patrimonio público al servicio de miles de aprendices. Reportar oportunamente las fallas es un deber reglamentario y un acto de diligencia y solidaridad.',
    discussionPrompt: '¿Qué acuerdos de cuidado podemos pactar hoy como ficha para entregar siempre el ambiente en óptimas condiciones?'
  },
  {
    id: 'sens-desercion',
    axis: 'Comunicación y Permanencia',
    title: 'Cuando surgen dificultades personales',
    scenario:
      'Un integrante de tu equipo lleva dos días sin venir ni responder mensajes por una situación económica y familiar difícil, y piensa retirarse sin avisar.',
    question: '¿Cuál es la ruta solidaria y reglamentaria para apoyarlo?',
    options: [
      { id: 'opt-1', label: 'Sacarlo del grupo de proyecto y no mencionar su caso' },
      { id: 'opt-2', label: 'Contactarlo con empatía y orientarlo hacia el instructor, Bienestar al Aprendiz y novedades formales' },
      { id: 'opt-3', label: 'Decirle que si falta tres días ya no tiene ninguna solución' },
      { id: 'opt-4', label: 'Poner su nombre en los trabajos sin que participe para tapar sus fallas' }
    ],
    normativeReflection:
      'El SENA cuenta con Bienestar al Aprendiz, acompañamiento psicosocial y novedades formales como el aplazamiento. Comunicar a tiempo previene la deserción y protege el proyecto formativo de la persona.',
    discussionPrompt: 'Escribe en el muro una palabra o consejo de apoyo para quienes atraviesan momentos difíciles durante la formación.'
  }
];

const rooms = new Map<string, LiveRoom>();

function createInitialRoom(code: string, ficha: string, instructorName: string): LiveRoom {
  return {
    code: code.toUpperCase(),
    ficha: ficha.trim() || '2994180',
    instructorName: instructorName.trim() || 'Instructor SENA',
    phase: 'voting',
    promptIndex: 0,
    customPrompt: null,
    votesByParticipant: new Map<string, string>(),
    reflections: [],
    participants: new Map<string, ParticipantInfo>(),
    updatedAt: Date.now()
  };
}

// Pre-seed open demonstration room SENA01 so first-time visitors can test live immediately
rooms.set('SENA01', createInitialRoom('SENA01', '2994180', 'Instructor de Inducción'));

function serializeRoom(room: LiveRoom) {
  const activePrompt = room.customPrompt ?? DEFAULT_PROMPTS[room.promptIndex] ?? DEFAULT_PROMPTS[0];
  const voteCounts: Record<string, number> = {};
  for (const option of activePrompt.options) {
    voteCounts[option.id] = 0;
  }
  for (const choice of room.votesByParticipant.values()) {
    if (Object.prototype.hasOwnProperty.call(voteCounts, choice)) {
      voteCounts[choice] += 1;
    }
  }
  return {
    code: room.code,
    ficha: room.ficha,
    instructorName: room.instructorName,
    phase: room.phase,
    promptIndex: room.promptIndex,
    isCustomPrompt: Boolean(room.customPrompt),
    activePrompt,
    voteCounts,
    totalVotes: room.votesByParticipant.size,
    reflections: room.reflections.slice(-30).reverse(),
    participantsCount: room.participants.size,
    participants: Array.from(room.participants.values())
  };
}

function generateRoomCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let result = '';
  for (let i = 0; i < 6; i += 1) {
    result += chars[Math.floor(Math.random() * chars.length)];
  }
  return rooms.has(result) ? generateRoomCode() : result;
}

async function startServer() {
  const app = express();
  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, activeRooms: rooms.size });
  });

  app.get('/Manual_de_induccion_Aprendices.html', (_req, res) => {
    res.sendFile(path.resolve(__dirname, 'Manual_de_induccion_Aprendices.html'));
  });

  app.get('/Manual_de_induccion_Aprendices.md', (_req, res) => {
    res.type('text/markdown; charset=utf-8');
    res.sendFile(path.resolve(__dirname, 'Manual_de_induccion_Aprendices.md'));
  });

  app.get('/api/rooms/:code', (req, res) => {
    const code = String(req.params.code || '').toUpperCase().trim();
    const room = rooms.get(code);
    if (!room) {
      res.status(404).json({ error: 'Sala no encontrada' });
      return;
    }
    res.json({ room: serializeRoom(room) });
  });

  const server = http.createServer(app);
  const wss = new WebSocketServer({ server, path: '/ws' });

  interface ClientMeta {
    ws: WebSocket;
    roomCode: string | null;
    participantId: string | null;
  }

  const clients = new Set<ClientMeta>();

  function broadcastRoom(code: string) {
    const room = rooms.get(code);
    if (!room) return;
    const payload = JSON.stringify({ type: 'room:state', payload: serializeRoom(room) });
    for (const client of clients) {
      if (client.roomCode === code && client.ws.readyState === WebSocket.OPEN) {
        client.ws.send(payload);
      }
    }
  }

  wss.on('connection', (ws) => {
    const meta: ClientMeta = { ws, roomCode: null, participantId: null };
    clients.add(meta);

    ws.on('message', (rawData) => {
      try {
        const message = JSON.parse(String(rawData));
        const type = String(message?.type || '');
        const data = message?.payload || {};

        if (type === 'room:create') {
          const requestedCode = String(data.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
          const code = requestedCode.length >= 4 ? requestedCode : generateRoomCode();
          const ficha = String(data.ficha || '2994180').slice(0, 20);
          const instructorName = String(data.instructorName || 'Instructor SENA').slice(0, 60);
          const participantId = String(data.participantId || `inst-${Date.now()}`);

          const room = rooms.get(code) ?? createInitialRoom(code, ficha, instructorName);
          room.ficha = ficha;
          room.instructorName = instructorName;
          rooms.set(code, room);

          // Leave previous room if any
          if (meta.roomCode && meta.participantId && meta.roomCode !== code) {
            const prev = rooms.get(meta.roomCode);
            if (prev) {
              prev.participants.delete(meta.participantId);
              broadcastRoom(meta.roomCode);
            }
          }

          meta.roomCode = code;
          meta.participantId = participantId;
          room.participants.set(participantId, {
            id: participantId,
            name: instructorName,
            role: 'instructor'
          });

          ws.send(JSON.stringify({ type: 'room:joined', payload: { code, participantId } }));
          broadcastRoom(code);
          return;
        }

        if (type === 'room:join') {
          const code = String(data.code || '').toUpperCase().trim();
          const room = rooms.get(code);
          if (!room) {
            ws.send(JSON.stringify({ type: 'room:error', payload: { message: `La sala ${code} no existe o aún no ha sido abierta.` } }));
            return;
          }
          const participantId = String(data.participantId || `user-${Date.now()}`);
          const name = String(data.name || 'Aprendiz SENA').trim().slice(0, 60) || 'Aprendiz SENA';
          const role = data.role === 'instructor' ? 'instructor' : 'apprentice';

          if (meta.roomCode && meta.participantId && meta.roomCode !== code) {
            const prev = rooms.get(meta.roomCode);
            if (prev) {
              prev.participants.delete(meta.participantId);
              broadcastRoom(meta.roomCode);
            }
          }

          meta.roomCode = code;
          meta.participantId = participantId;
          room.participants.set(participantId, { id: participantId, name, role });

          ws.send(JSON.stringify({ type: 'room:joined', payload: { code, participantId } }));
          broadcastRoom(code);
          return;
        }

        if (!meta.roomCode) return;
        const room = rooms.get(meta.roomCode);
        if (!room) return;

        const senderParticipant = meta.participantId ? room.participants.get(meta.participantId) : null;
        const isInstructorSender = senderParticipant?.role === 'instructor';

        if (type === 'instructor:set_prompt') {
          if (!isInstructorSender) return;
          const index = Number(data.promptIndex);
          if (!Number.isNaN(index) && index >= 0 && index < DEFAULT_PROMPTS.length) {
            room.promptIndex = index;
            room.customPrompt = null;
            room.phase = 'voting';
            room.votesByParticipant.clear();
            room.updatedAt = Date.now();
            broadcastRoom(room.code);
          }
          return;
        }

        if (type === 'instructor:custom_prompt') {
          if (!isInstructorSender) return;
          const title = String(data.title || '').trim().slice(0, 120);
          const scenario = String(data.scenario || '').trim().slice(0, 400);
          const question = String(data.question || '').trim().slice(0, 240);
          const rawOptions = Array.isArray(data.options) ? data.options : [];
          const options: LiveOption[] = rawOptions
            .map((opt: unknown, idx: number) => ({
              id: `custom-${idx + 1}`,
              label: String(opt || '').trim().slice(0, 140)
            }))
            .filter((o: LiveOption) => o.label.length > 0)
            .slice(0, 4);

          if (question && options.length >= 2) {
            room.customPrompt = {
              id: `custom-${Date.now()}`,
              axis: 'Caso Personalizado en Ambiente de aprendizaje',
              title: title || 'Sensibilización en Vivo',
              scenario: scenario || 'Situación planteada por el instructor para análisis de la ficha.',
              question,
              options,
              normativeReflection:
                String(data.normativeReflection || '').trim().slice(0, 400) ||
                'Analicemos en grupo cómo esta situación se relaciona con nuestros valores institucionales y el Reglamento del Aprendiz.',
              discussionPrompt: 'Comparte en el muro de sensibilización el aprendizaje clave de este caso.'
            };
            room.phase = 'voting';
            room.votesByParticipant.clear();
            room.updatedAt = Date.now();
            broadcastRoom(room.code);
          }
          return;
        }

        if (type === 'instructor:set_phase') {
          if (!isInstructorSender) return;
          const phase = data.phase;
          if (phase === 'waiting' || phase === 'voting' || phase === 'revealed') {
            room.phase = phase;
            room.updatedAt = Date.now();
            broadcastRoom(room.code);
          }
          return;
        }

        if (type === 'instructor:reset_votes') {
          if (!isInstructorSender) return;
          room.votesByParticipant.clear();
          room.phase = 'voting';
          room.updatedAt = Date.now();
          broadcastRoom(room.code);
          return;
        }

        if (type === 'instructor:clear_reflections') {
          if (!isInstructorSender) return;
          room.reflections = [];
          room.updatedAt = Date.now();
          broadcastRoom(room.code);
          return;
        }

        if (type === 'apprentice:vote') {
          if (!meta.participantId) return;
          const optionId = String(data.optionId || '').trim();
          const activePrompt = room.customPrompt ?? DEFAULT_PROMPTS[room.promptIndex] ?? DEFAULT_PROMPTS[0];
          const valid = activePrompt.options.some((opt) => opt.id === optionId);
          if (valid && room.phase === 'voting') {
            room.votesByParticipant.set(meta.participantId, optionId);
            room.updatedAt = Date.now();
            broadcastRoom(room.code);
          }
          return;
        }

        if (type === 'apprentice:reflect') {
          const reflectionId = String(data.id || `${meta.participantId}-${Date.now()}`);
          const text = String(data.text || '').trim().slice(0, 260);
          const participant = meta.participantId ? room.participants.get(meta.participantId) : null;
          const author = String(data.author || participant?.name || 'Aprendiz SENA').trim().slice(0, 50);

          if (!text) return;
          // Idempotency guard against duplicate deliveries
          if (room.reflections.some((item) => item.id === reflectionId)) return;

          const now = new Date();
          const hh = String(now.getHours()).padStart(2, '0');
          const mm = String(now.getMinutes()).padStart(2, '0');
          room.reflections.push({
            id: reflectionId,
            author,
            text,
            createdAt: `${hh}:${mm}`
          });
          if (room.reflections.length > 60) {
            room.reflections = room.reflections.slice(-60);
          }
          room.updatedAt = Date.now();
          broadcastRoom(room.code);
        }
      } catch {
        // Ignore malformed WebSocket payloads safely
      }
    });

    ws.on('close', () => {
      clients.delete(meta);
      if (meta.roomCode && meta.participantId) {
        const room = rooms.get(meta.roomCode);
        if (room) {
          room.participants.delete(meta.participantId);
          broadcastRoom(meta.roomCode);
        }
      }
    });
  });

  const isProduction = process.env.NODE_ENV === 'production';
  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const port = Number(process.env.APP_PORT || 3000);
  server.listen(port, '0.0.0.0', () => {
    console.log(`Inducción SENA server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
