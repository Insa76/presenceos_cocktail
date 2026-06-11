import { useEffect, useRef, useState } from "react";

type AudioSegment = {
  kind: "CATEGORY" | "ITEM";
  text: string;
};

export default function MenuAudioPlayer({
  venueId,
  sessionId,
}: {
  venueId: string;
  sessionId: string;
}) {
  const [segments, setSegments] =
    useState<AudioSegment[]>([]);
  const [currentIndex, setCurrentIndex] =
    useState(0);
  const [playing, setPlaying] =
    useState(false);

  const utteranceRef =
    useRef<SpeechSynthesisUtterance | null>(
      null
    );

  /* =========================
     Cargar audio script
  ========================= */

  useEffect(() => {
    fetch(
      `http://localhost:3000/menu/${venueId}/audio`
    )
      .then((r) => r.json())
      .then((d) => setSegments(d.segments));
  }, [venueId]);

  /* =========================
     Tracking
  ========================= */

  const track = async (
    type: string,
    metadata: any = {}
  ) => {
    await fetch(
      "http://localhost:3000/interaction",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          sessionId,
          type,
          metadata,
        }),
      }
    );
  };

  /* =========================
     Reproducción
  ========================= */

  const speak = (index: number) => {
    if (!segments[index]) return;

    const utter =
      new SpeechSynthesisUtterance(
        segments[index].text
      );

    utter.lang = "es-AR";
    utter.rate = 0.95;

    utter.onend = () => {
      setPlaying(false);
      setCurrentIndex(index + 1);
    };

    utteranceRef.current = utter;
    speechSynthesis.speak(utter);

    track("AUDIO_MENU_SEGMENT", {
      index,
      kind: segments[index].kind,
    });
  };

  const play = () => {
    if (!segments.length) return;

    track("AUDIO_MENU_PLAY");
    setPlaying(true);
    speak(currentIndex);
  };

  const pause = () => {
    speechSynthesis.cancel();
    setPlaying(false);
  };

  const next = () => {
    speechSynthesis.cancel();
    speak(currentIndex + 1);
  };

  /* =========================
     UI
  ========================= */

  return (
    <div className="fixed bottom-20 right-4 bg-black text-white p-4 rounded-xl space-y-3 shadow-lg z-30 w-56">
      <div className="text-sm font-semibold">
        🎧 Escuchar menú
      </div>

      <div className="flex gap-2">
        {!playing ? (
          <button
            onClick={play}
            className="flex-1 bg-white text-black rounded py-2 text-sm"
          >
            ▶️ Escuchar
          </button>
        ) : (
          <button
            onClick={pause}
            className="flex-1 bg-white text-black rounded py-2 text-sm"
          >
            ⏸ Pausar
          </button>
        )}

        <button
          onClick={next}
          className="flex-1 border border-white rounded py-2 text-sm"
        >
          ⏭
        </button>
      </div>

      <div className="text-xs text-gray-300">
        {currentIndex + 1} / {segments.length}
      </div>
    </div>
  );
}
