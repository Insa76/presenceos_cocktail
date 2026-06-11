type Log = {
  id: string;
  action: "MUTE" | "UNMUTE";
  performedBy?: string | null;
  createdAt: string;
};

type Props = {
  logs: Log[];
};

export function AlertMuteTimeline({ logs }: Props) {
  if (!logs.length) {
    return (
      <div className="text-sm text-gray-500">
        Sin historial disponible
      </div>
    );
  }

  return (
    <div className="border-l pl-4 space-y-4">
      {logs.map((log) => (
        <div key={log.id}>
          <div className="font-semibold">
            {log.action === "MUTE"
              ? "🔕 Silenciada"
              : "🔔 Reactivada"}
          </div>
          <div className="text-sm text-gray-600">
            {log.performedBy ?? "Sistema"} —{" "}
            {new Date(log.createdAt).toLocaleString()}
          </div>
        </div>
      ))}
    </div>
  );
}
