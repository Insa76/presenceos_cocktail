import { PrimaryButton } from "../ui/Buttons";
import { confirmPayment, markReady } from "../../services/staffApi";

export function TableActions({ zone }) {
  if (zone.status === "PAYMENT_PENDING") {
    return (
      <PrimaryButton onClick={() => confirmPayment(zone.id)}>
        ✔ Confirmar pago
      </PrimaryButton>
    );
  }

  if (zone.status === "READY_TO_CLEAR") {
    return (
      <PrimaryButton onClick={() => markReady(zone.id)}>
        🧹 Marcar limpia
      </PrimaryButton>
    );
  }

  return null;
}

export default TableActions;