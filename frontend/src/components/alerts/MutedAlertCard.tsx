import { useState } from "react";
import { AlertMuteHistoryModal } from "./AlertMuteHistoryModal";
import { usePermissions } from "../../hooks/usePermissions";

type MutedAlert = {
  id: string;
  startTime: string;
  endTime: string;
  enabled: boolean;
  venue?: {
    name: string;
  };
};

type Props = {
  mute: MutedAlert;
  onDisable: (id: string) => void;
  onEnable: (id: string) => void;
};

export function MutedAlertCard({ mute, onDisable, onEnable }: Props) {
  const [showHistory, setShowHistory] = useState(false);
  const { canMute, canViewLogs } = usePermissions();

  return (
    <div className="border rounded-lg p-4 flex justify-between items-center">
      <div>
        <div className="font-semibold">
          Venue: {mute.venue?.name ?? "Global"}
        </div>

        <div className="text-sm text-gray-600">
          ⏱ {mute.startTime} – {mute.endTime}
        </div>

        {canViewLogs && (
          <button
            onClick={() => setShowHistory(true)}
            className="mt-2 text-sm text-blue-600"
          >
            Ver historial
          </button>
        )}

        {canMute &&
          (mute.enabled ? (
            <button onClick={() => onDisable(mute.id)}>Desmutear ahora</button>
          ) : (
            <button onClick={() => onEnable(mute.id)}>Reactivar</button>
          ))}
      </div>

      {!mute.enabled && (
        <div className="text-xs text-gray-500">Reactivada automáticamente</div>
      )}

      {showHistory && (
        <AlertMuteHistoryModal
          muteId={mute.id}
          onClose={() => setShowHistory(false)}
        />
      )}
    </div>
  );
}
