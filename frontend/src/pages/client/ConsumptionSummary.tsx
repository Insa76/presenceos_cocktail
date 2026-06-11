import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

type ConsumptionItem = {
  id: string;
  name: string;
  quantity: number;
  unitPrice: number;
};

export default function ConsumptionSummary() {
  const { venueId } = useParams();
  const navigate = useNavigate();

  const [items, setItems] = useState<
    ConsumptionItem[]
  >([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 👉 MOCK por ahora (después viene del backend)
    setTimeout(() => {
      setItems([
        {
          id: "1",
          name: "Gin Tonic",
          quantity: 2,
          unitPrice: 2500,
        },
        {
          id: "2",
          name: "Pizza Napolitana",
          quantity: 1,
          unitPrice: 4500,
        },
      ]);
      setLoading(false);
    }, 600);
  }, []);

  const total = items.reduce(
    (sum, i) => sum + i.quantity * i.unitPrice,
    0
  );

  <p className="text-xs text-neutral-500 text-center mt-2">
  Los precios incluyen impuestos.
  </p>

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-neutral-500">
        Cargando resumen…
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-100 pb-28">
      {/* Header */}
      <header className="sticky top-0 bg-white shadow p-4 z-10">
  <h1 className="text-xl font-bold">
    🧾 Resumen de consumo
  </h1>
  <p className="text-sm text-neutral-500 mt-1">
    Este resumen es informativo. El pago se realiza
    normalmente con el mozo.
  </p>
</header>

      {/* Lista */}
      <main className="p-4 space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-sm p-4 flex justify-between items-center"
          >
            <div>
              <p className="font-medium">{item.name}</p>
              <p className="text-xs text-neutral-500">
                {item.quantity} × ${item.unitPrice.toLocaleString()}
              </p>
            </div>

            <p className="font-semibold">
              ${(item.quantity * item.unitPrice).toLocaleString()}
            </p>
          </div>
        ))}
      </main>

      {/* Footer fijo */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white border-t shadow p-4">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm text-neutral-600">Total</span>
          <span className="text-xl font-bold">${total.toLocaleString()}</span>
        </div>

        <button
          onClick={async () => {
            const sessionId = localStorage.getItem("presenceos_session");
            if (!sessionId) return;

            await fetch("http://localhost:3000/interaction", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                sessionId,
                type: "REQUEST_BILL",
              }),
            });

            navigate(`/experience/${venueId}`);
          }}
          className="w-full bg-black text-white rounded-xl py-4 text-base font-semibold"
        >
          Avisar al mozo que queremos la cuenta
        </button>

        <button
          onClick={() => navigate(-1)}
          className="w-full mt-2 text-sm text-neutral-500"
        >
          Volver a la carta
        </button>
      </footer>
    </div>
  );
}
