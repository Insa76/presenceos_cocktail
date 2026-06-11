import { useState } from "react";
import { useZoneLogs } from "../../hooks/useZoneLogs";
import TableTimeline from "./TableTimeline";

type Zone = {
  id: string;
  name: string;
  status: string;
  statusAt: string;
};

const STATUS_LABELS: Record<string, string> = {
  FREE: "Libre",
  OCCUPIED: "Ocupada",
  REQUESTED_BILL: "Pidió la cuenta",
  PAYMENT_PENDING: "Pago en proceso",
  PAID_UNCONFIRMED: "Pagó (sin confirmar)",
  READY_TO_CLEAR: "Lista para limpiar",
};

const STATUS_COLORS: Record<string, string> = {
  FREE: "bg-green-100 text-green-800",
  OCCUPIED: "bg-blue-100 text-blue-800",
  REQUESTED_BILL: "bg-yellow-100 text-yellow-800",
  PAYMENT_PENDING: "bg-orange-100 text-orange-800",
  PAID_UNCONFIRMED: "bg-purple-100 text-purple-800",
  READY_TO_CLEAR: "bg-red-100 text-red-800",
};

export default function TableCard({
  zone,
}: {
  zone: Zone;
}) {
  const [openLogs, setOpenLogs] = useState(false);

  const { logs, loading } = useZoneLogs(
    openLogs ? zone.id : undefined
  );

  return (
    <div className="rounded-xl border bg-white p-4 shadow-sm space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">
            {zone.name}
          </h3>
          <div className="text-xs text-gray-500">
            Último cambio:{" "}
            {new Date(zone.statusAt).toLocaleTimeString()}
          </div>
        </div>

        <span
          className={`text-xs font-medium px-2 py-1 rounded-full ${STATUS_COLORS[zone.status]}`}
        >
          {STATUS_LABELS[zone.status] ?? zone.status}
        </span>
      </div>

      {/* Acciones rápidas (placeholder, se conectan luego) */}
      <div className="flex gap-2">
        {zone.status === "REQUESTED_BILL" && (
          <button className="flex-1 rounded-lg bg-black text-white py-2 text-sm">
            Confirmar pago
          </button>
        )}

        {zone.status === "READY_TO_CLEAR" && (
          <button className="flex-1 rounded-lg bg-green-600 text-white py-2 text-sm">
            Marcar libre
          </button>
        )}
      </div>

      {/* Logs */}
      <button
        onClick={() => setOpenLogs(!openLogs)}
        className="text-xs text-gray-500 underline"
      >
        {openLogs
          ? "Ocultar historial"
          : "Ver historial"}
      </button>

      {openLogs && (
        <div className="pt-2">
          {loading ? (
            <div className="text-sm text-gray-400">
              Cargando historial…
            </div>
          ) : (
            <TableTimeline logs={logs} />
          )}
        </div>
      )}
    </div>
  );
}
