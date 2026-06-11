import { useState } from "react";
import { VenueAlertMute } from "../../types/alerts";

const DAYS = [
  { id: 0, label: "Dom" },
  { id: 1, label: "Lun" },
  { id: 2, label: "Mar" },
  { id: 3, label: "Mié" },
  { id: 4, label: "Jue" },
  { id: 5, label: "Vie" },
  { id: 6, label: "Sáb" },
];

type Props = {
  mute: VenueAlertMute;
  onSave: (mute: VenueAlertMute) => void;
};

export function VenueMuteScheduleEditor({
  mute,
  onSave,
}: Props) {
  const [enabled, setEnabled] = useState(mute.enabled);
  const [startTime, setStartTime] = useState(mute.startTime);
  const [endTime, setEndTime] = useState(mute.endTime);
  const [days, setDays] = useState<number[]>(mute.days);

  function toggleDay(day: number) {
    setDays((prev) =>
      prev.includes(day)
        ? prev.filter((d) => d !== day)
        : [...prev, day]
    );
  }

  function handleSave() {
    onSave({
      ...mute,
      enabled,
      startTime,
      endTime,
      days,
    });
  }

  return (
    <div className="border rounded-lg p-4 bg-white space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-sm">
          Silenciar alertas por horario
        </h3>

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={enabled}
            onChange={(e) =>
              setEnabled(e.target.checked)
            }
          />
          Activo
        </label>
      </div>

      {/* Días */}
      <div>
        <p className="text-xs text-gray-600 mb-2">
          Días
        </p>

        <div className="flex gap-2 flex-wrap">
          {DAYS.map((day) => {
            const active = days.includes(day.id);

            return (
              <button
                key={day.id}
                type="button"
                onClick={() =>
                  toggleDay(day.id)
                }
                className={`px-3 py-1 rounded text-xs border ${
                  active
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                {day.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Horarios */}
      <div className="flex gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-xs text-gray-600">
            Desde
          </label>
          <input
            type="time"
            value={startTime}
            onChange={(e) =>
              setStartTime(e.target.value)
            }
            className="border rounded px-2 py-1 text-sm"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs text-gray-600">
            Hasta
          </label>
          <input
            type="time"
            value={endTime}
            onChange={(e) =>
              setEndTime(e.target.value)
            }
            className="border rounded px-2 py-1 text-sm"
          />
        </div>
      </div>

      {/* Guardar */}
      <div className="pt-2">
        <button
          onClick={handleSave}
          className="px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
        >
          Guardar cambios
        </button>
      </div>
    </div>
  );
}
