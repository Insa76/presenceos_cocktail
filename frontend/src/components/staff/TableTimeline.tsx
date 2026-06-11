import { formatDistanceToNow } from "date-fns";

type Log = {
  id: string;
  from: string;
  to: string;
  actorType: "SYSTEM" | "STAFF" | "ADMIN";
  reason?: string | null;
  createdAt: string;
};

export default function TableTimeline({
  logs,
}: {
  logs: Log[];
}) {
  if (logs.length === 0) {
    return (
      <div className="text-sm text-gray-500">
        Sin movimientos registrados
      </div>
    );
  }

  return (
    <div className="space-y-3 border-l pl-4">
      {logs.map((log) => (
        <div key={log.id} className="relative">
          <div className="absolute -left-[9px] top-1 w-3 h-3 bg-blue-500 rounded-full" />

          <div className="text-sm font-medium">
            {log.from} → {log.to}
          </div>

          <div className="text-xs text-gray-500">
            {log.actorType} ·{" "}
            {formatDistanceToNow(
              new Date(log.createdAt),
              { addSuffix: true }
            )}
          </div>

          {log.reason && (
            <div className="text-xs italic text-gray-600">
              {log.reason}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
