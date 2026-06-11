import { useEffect, useRef, useState } from "react";
import { AnimatedMetricCard } from "../components/demo/AnimatedMetricCard";
import {
  Martini,
  ChartColumn,
  Sparkles,
  Wine,
  GlassWater
} from "lucide-react";

/* =========================
   Tipos
========================= */
type Message = {
  id: number;
  from: "system" | "user";
  text: string;
};

type Narration = {
  id: number;
  text: string;
};

type DemoPhase = "intro" | "story" | "finished";

/* =========================
   Animaciones Apple
========================= */
const fadeUp = (delay = 0) => ({
  transform: "translateY(14px)",
  opacity: 0,
  animation: `fadeUp 0.9s ease-out forwards`,
  animationDelay: `${delay}s`,
});

/* =========================
   Chat visual
========================= */
function ChatPhone({
  title,
  messages,
  delay = 0,
}: {
  title: string;
  messages: Message[];
  delay?: number;
}) {
  return (
    <div
      style={{
        width: 320,
        height: 560,
        background: "#111b21",
        borderRadius: 28,
        boxShadow: "0 30px 80px rgba(0,0,0,0.6)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        ...fadeUp(delay),
      }}
    >
      <div
        style={{
          background: "#202c33",
          padding: "14px 18px",
          color: "#e9edef",
          fontWeight: 600,
          fontSize: 14,
        }}
      >
        {title}
      </div>

      <div
        style={{
          flex: 1,
          padding: 16,
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        {messages.map((m, i) => (
          <div
            key={m.id}
            style={{
              alignSelf: m.from === "system" ? "flex-start" : "flex-end",
              background: m.from === "system" ? "#202c33" : "#005c4b",
              color: "#e9edef",
              padding: "10px 14px",
              borderRadius: 14,
              maxWidth: "80%",
              fontSize: 14,
              opacity: 0,
              transform: "translateY(8px)",
              animation: "fadeUp 0.6s ease-out forwards",
              animationDelay: `${i * 0.25}s`,
            }}
          >
            {m.text}
          </div>
        ))}
      </div>

      <div
        style={{
          background: "#202c33",
          padding: 10,
          fontSize: 12,
          color: "#8696a0",
          textAlign: "center",
        }}
      >
        PresenceOS activo
      </div>
    </div>
  );
}

/* =========================
   Slides del flujo (Hero)
========================= */
const FLOW_SLIDES = [
  {
    image: "src/assets/flow-scan.jpeg",
    title: "El cliente llega a la mesa",
    desc: "Escanea un QR o toca un NFC",
  },
  {
    image: "src/assets/flow-context.jpeg",
    title: "PresenceOS entiende el contexto",
    desc: "Zona, tiempo y comportamiento",
  },
  {
    image: "src/assets/flow-message.jpeg",
    title: "Mensaje en el momento justo",
    desc: "Sin interrumpir la experiencia",
  },
  {
    image: "src/assets/flow-conversion.jpeg",
    title: "Más conversión",
    desc: "Mejor experiencia y resultados",
  },
];

/* =========================
   Página Demo
========================= */
export default function DemoPage() {
  const [phase, setPhase] = useState<DemoPhase>("intro");
  const [flowIndex, setFlowIndex] = useState(0);

  const [mesa1, setMesa1] = useState<Message[]>([]);
  const [mesa2, setMesa2] = useState<Message[]>([]);
  const [narration, setNarration] = useState<Narration | null>(null);
  const [metrics, setMetrics] = useState({ mesa1: 0, mesa2: 0 });

  const timers = useRef<number[]>([]);

  const schedule = (fn: () => void, ms: number) => {
    const t = window.setTimeout(fn, ms);
    timers.current.push(t);
  };

  /* =========================
     HERO SLIDES AUTOPLAY
  ========================= */
  useEffect(() => {
    if (phase !== "intro") return;

    const interval = setInterval(() => {
      setFlowIndex((i) => (i + 1) % FLOW_SLIDES.length);
    }, 3400);

    // ⏱️ Duración total del intro (2 vueltas)
    schedule(() => {
      clearInterval(interval);
      setPhase("story");
      startDemo();
    }, 3400 * FLOW_SLIDES.length * 1);

    return () => clearInterval(interval);
  }, [phase]);

  /* =========================
     STORY DEMO
  ========================= */
  const startDemo = () => {
    schedule(() => {
      setNarration({
        id: 1,
        text: "En un restaurante, cada mesa vive una experiencia distinta.",
      });
    }, 600);

    schedule(() => {
      setNarration({
        id: 2,
        text: "Dos mesas. Mismo lugar. Mismo menú.",
      });
      setMesa1([{ id: 1, from: "system", text: "📖 ¿Querés ver el menú?" }]);
      setMesa2([{ id: 1, from: "system", text: "📖 ¿Querés ver el menú?" }]);
      setMetrics({ mesa1: 5, mesa2: 5 });
    }, 3000);

    schedule(() => {
      setNarration({
        id: 3,
        text: "Pero solo una recibe el mensaje correcto en el momento justo.",
      });
    }, 6000);

    schedule(() => {
      setMesa2((m) => [
        ...m,
        { id: 2, from: "system", text: "🙋‍♂️ ¿Necesitás ayuda?" },
      ]);
      setMetrics({ mesa1: 8, mesa2: 22 });
    }, 8200);

    schedule(() => {
      setMesa2((m) => [
        ...m,
        { id: 3, from: "user", text: "Sí, ¿qué me recomendás?" },
      ]);
    }, 10400);

    schedule(() => {
      setMesa2((m) => [
        ...m,
        {
          id: 4,
          from: "system",
          text: "✨ Te recomiendo nuestros platos más pedidos. ¿Querés verlos?",
        },
      ]);
    }, 11800);

    schedule(() => {
      setMesa2((m) => [
        ...m,
        {
          id: 5,
          from: "user",
          text: "👉 Dale, mostrame los más pedidos",
        },
      ]);
    }, 13200);

    schedule(() => {
      setNarration({
        id: 4,
        text: "PresenceOS entiende el contexto y actúa sin interrumpir.",
      });
    }, 14000);

    schedule(() => {
      setNarration({
        id: 5,
        text: "Más atención. Más conversión. Mejor experiencia.",
      });
      setMetrics({ mesa1: 10, mesa2: 38 });
      setPhase("finished");
    }, 16500);
  };

  return (
    <div
      style={{
        background: "#0b141a",
        minHeight: "100vh",
        padding: 48,
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont",
        color: "#e9edef",
      }}
    >
      <style>
        {`
          @keyframes fadeUp {
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>

      <h1 style={{ marginBottom: 6, ...fadeUp(0) }}>PresenceOS</h1>
      <p style={{ opacity: 0.6, marginBottom: 32, ...fadeUp(0.2) }}>
        Inteligencia contextual para experiencias reales
      </p>

      {/* =========================
    IMAGEN REAL – CONTEXTO
========================= */}
      <div
        style={{
          maxWidth: 820,
          margin: "0 auto 48px",
          position: "relative",
        }}
      >
        <img
          src="src/assets/restaurant-qr.jpeg"
          alt="Cliente escaneando QR"
          style={{
            width: "100%",
            borderRadius: 20,
            display: "block",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: 20,
            background:
              "linear-gradient(to bottom, rgba(11,20,26,0) 60%, #0b141a 100%)",
          }}
        />
      </div>

      <p
        style={{
          textAlign: "center",
          fontSize: 15,
          opacity: 0.6,
          marginBottom: 40,
        }}
      >
        El cliente no descarga apps. No crea cuentas.
        <br />
        Simplemente escanea y PresenceOS hace el resto.
      </p>

      {/* HERO FLOW */}
      {phase === "intro" && (
        <div
          key={flowIndex}
          style={{
            maxWidth: 420,
            margin: "0 auto 56px",
            padding: 28,
            borderRadius: 22,
            background: "#111b21",
            boxShadow: "0 30px 60px rgba(0,0,0,0.5)",
            textAlign: "center",
            animation: "fadeUp 0.6s ease-out",
          }}
        >
          <img
            src={FLOW_SLIDES[flowIndex].image}
            alt={FLOW_SLIDES[flowIndex].title}
            style={{
              width: 180,
              height: 120,
              objectFit: "cover",
              borderRadius: 16,
              marginBottom: 16,
              boxShadow: "0 16px 32px rgba(0,0,0,0.4)",
            }}
          />
          <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>
            {FLOW_SLIDES[flowIndex].title}
          </div>
          <div style={{ fontSize: 15, opacity: 0.7 }}>
            {FLOW_SLIDES[flowIndex].desc}
          </div>
        </div>
      )}

      {/* NARRACIÓN */}
      {narration && (
        <div
          style={{
            fontSize: 22,
            maxWidth: 720,
            margin: "0 auto 40px",
            textAlign: "center",
            lineHeight: 1.4,
            ...fadeUp(0),
          }}
        >
          {narration.text}
        </div>
      )}

      {/* MÉTRICAS */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 32,
          marginBottom: 40,
        }}
      >
        <AnimatedMetricCard title="Conversión · Mesa 1" value={metrics.mesa1} />
        <AnimatedMetricCard
          title="Conversión · Mesa 2"
          value={metrics.mesa2}
          highlight
        />
      </div>

      {/* CHATS */}
      <div style={{ display: "flex", gap: 48, justifyContent: "center" }}>
        <ChatPhone
          title="Mesa 1 · Sin PresenceOS"
          messages={mesa1}
          delay={0.3}
        />
        <ChatPhone
          title="Mesa 2 · Con PresenceOS"
          messages={mesa2}
          delay={0.6}
        />
      </div>

      {phase === "finished" && (
        <div style={{ marginTop: 64, textAlign: "center" }}>
          <div style={{ fontSize: 24, fontWeight: 600 }}>
            PresenceOS no interrumpe.
          </div>
          <div style={{ fontSize: 18, opacity: 0.75 }}>
            Simplemente aparece cuando el cliente lo necesita.
          </div>
        </div>
      )}
    </div>
  );
}
