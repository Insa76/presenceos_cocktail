import { VenueAlertMute } from "../../types/alerts";

const DAYS = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

type Props = {
  mute: VenueAlertMute;
  onToggle: (id: string, enabled: boolean) => void;
};

export function VenueMuteScheduleCard({
  mute,
  onToggle,
}: Props) {
  return (
    <div className="border rounded-lg p-4 bg-white space-y-3">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold text-sm">
          Silenciar alertas
        </h3>

        <input
          type="checkbox"
          checked={mute.enabled}
          onChange={(e) =>
            onToggle(mute.id, e.target.checked)
          }
        />
      </div>

      <div className="text-sm text-gray-600">
        ⏰ {mute.startTime} → {mute.endTime}
      </div>

      <div className="flex gap-2 flex-wrap">
        {mute.days.map((d) => (
          <span
            key={d}
            className="px-2 py-1 text-xs bg-gray-100 rounded"
          >
            {DAYS[d]}
          </span>
        ))}
      </div>
    </div>
  );
}
