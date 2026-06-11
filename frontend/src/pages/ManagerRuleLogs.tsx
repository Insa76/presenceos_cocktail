import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

type RuleLog = {
  id: string;
  executedAt: string;
  activated: number;
  deactivated: number;
  details?: {
    itemId: string;
    action: string;
    views: number;
  }[];
};

export default function ManagerRuleLogs() {
  const { venueId } = useParams();
  const [logs, setLogs] = useState<RuleLog[]>([]);

  useEffect(() => {
    fetch(
      `http://localhost:3000/manager/${venueId}/rules/logs`
    )
      .then((res) => res.json())
      .then((data) => setLogs(data.logs));
  }, [venueId]);

  return (
    <div className="min-h-screen bg-neutral-100 p-6 space-y-6">
      <h1 className="text-2xl font-bold">
        Historial de reglas
      </h1>

      {logs.length === 0 ? (
        <div className="text-gray-500">
          No hay ejecuciones registradas
        </div>
      ) : (
        <div className="space-y-4">
          {logs.map((log) => (
            <div
              key={log.id}
              className="bg-white rounded-xl p-4 shadow space-y-2"
            >
              <div className="text-sm text-gray-500">
                {new Date(
                  log.executedAt
                ).toLocaleString()}
              </div>

              <div className="text-sm">
                ⭐ Destacados:{" "}
                <strong>{log.activated}</strong>{" "}
                | ❌ Quitados:{" "}
                <strong>
                  {log.deactivated}
                </strong>
              </div>

              {log.details && (
                <details className="text-sm">
                  <summary className="cursor-pointer text-gray-600">
                    Ver detalles
                  </summary>
                  <ul className="list-disc ml-5 mt-2">
                    {log.details.map(
                      (d, i) => (
                        <li key={i}>
                          {d.action} →{" "}
                          {d.itemId} (
                          {d.views} vistas)
                        </li>
                      )
                    )}
                  </ul>
                </details>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
