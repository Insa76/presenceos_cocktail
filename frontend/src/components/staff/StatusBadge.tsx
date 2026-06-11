export function StatusBadge({ status }) {
  const map = {
    FREE: "🟢 Libre",
    OCCUPIED: "🟡 Ocupada",
    REQUESTED_BILL: "🔴 Cuenta pedida",
    PAYMENT_PENDING: "🔴 Pago pendiente",
    PAID_UNCONFIRMED: "🟠 Pagó (verificar)",
    READY_TO_CLEAR: "🟠 Lista para limpiar",
  };

  return (
    <span className="text-sm font-medium">
      {map[status]}
    </span>
  );
}
export default StatusBadge;
