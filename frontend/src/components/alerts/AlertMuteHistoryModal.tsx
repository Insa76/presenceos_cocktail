import { useQuery } from "@tanstack/react-query";
import { AlertMuteTimeline } from "./AlertMuteTimeline";

type Props = {
  muteId: string;
  onClose: () => void;
};

export function AlertMuteHistoryModal({
  muteId,
  onClose,
}: Props) {
  const { data, isLoading } = useQuery({
    queryKey: ["mute-logs", muteId],
    queryFn: async () => {
      const res = await fetch(
        `http://localhost:3000/alerts/muted/${muteId}/logs`
      );
      return res.json();
    },
  });

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-lg font-bold mb-4">
          Historial de mute
        </h2>

        {isLoading ? (
          <div>Cargando...</div>
        ) : (
          <AlertMuteTimeline logs={data.logs ?? []} />
        )}

        <button
          onClick={onClose}
          className="mt-4 text-sm text-gray-600 hover:underline"
        >
          Cerrar
        </button>
      </div>
    </div>
  );
}
