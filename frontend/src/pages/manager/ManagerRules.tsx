import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

type SimulationResult = {
  simulatedAt: string;
  thresholds: {
    featureThreshold: number;
    unfeatureThreshold: number;
  };
  toFeature: {
    itemId: string;
    name: string;
    views: number;
  }[];
  toUnfeature: {
    itemId: string;
    name: string;
    views: number;
  }[];
};

export default function ManagerRules() {
  const { venueId } = useParams();
  const [rule, setRule] = useState({
    isEnabled: false,
    featureThreshold: 20,
    unfeatureThreshold: 10,
  });

  const [simulation, setSimulation] =
    useState<SimulationResult | null>(
      null
    );

  useEffect(() => {
    fetch(
      `http://localhost:3000/manager/${venueId}/rules`
    )
      .then((res) => res.json())
      .then((data) =>
        setRule(data.autoFeature)
      );
  }, [venueId]);

  const simulate = async () => {
    const res = await fetch(
      `http://localhost:3000/manager/${venueId}/rules/simulate`,
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          featureThreshold:
            rule.featureThreshold,
          unfeatureThreshold:
            rule.unfeatureThreshold,
        }),
      }
    );

    const data = await res.json();
    setSimulation(data);
  };

  const save = async () => {
    await fetch(
      `http://localhost:3000/manager/${venueId}/rules/auto-feature`,
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify(rule),
      }
    );
    alert("Regla guardada");
  };

  return (
    <div className="min-h-screen bg-neutral-100 p-6 space-y-6">
      <h1 className="text-2xl font-bold">
        Reglas automáticas
      </h1>

      <div className="bg-white rounded-xl p-4 space-y-4 shadow">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={rule.isEnabled}
            onChange={(e) =>
              setRule({
                ...rule,
                isEnabled:
                  e.target.checked,
              })
            }
          />
          <span>
            Activar destacado automático
          </span>
        </label>

        <div>
          <label className="text-sm">
            Destacar si vistas ≥
          </label>
          <input
            type="number"
            value={rule.featureThreshold}
            onChange={(e) =>
              setRule({
                ...rule,
                featureThreshold:
                  Number(e.target.value),
              })
            }
            className="border rounded px-2 py-1 w-full"
          />
        </div>

        <div>
          <label className="text-sm">
            Quitar destacado si vistas
            &lt;
          </label>
          <input
            type="number"
            value={rule.unfeatureThreshold}
            onChange={(e) =>
              setRule({
                ...rule,
                unfeatureThreshold:
                  Number(e.target.value),
              })
            }
            className="border rounded px-2 py-1 w-full"
          />
        </div>

        <div className="flex gap-2">
          <button
            onClick={simulate}
            className="border px-4 py-2 rounded"
          >
            Simular
          </button>

          <button
            onClick={save}
            className="bg-black text-white px-4 py-2 rounded"
          >
            Guardar regla
          </button>
        </div>
      </div>

      {simulation && (
        <div className="bg-white rounded-xl p-4 shadow space-y-3">
          <h2 className="font-semibold">
            Resultado de la simulación
          </h2>

          <div>
            ⭐ Se destacarían:
            <ul className="list-disc ml-5">
              {simulation.toFeature.map(
                (i) => (
                  <li key={i.itemId}>
                    {i.name} ({i.views}{" "}
                    vistas)
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            ❌ Se quitaría el destacado:
            <ul className="list-disc ml-5">
              {simulation.toUnfeature.map(
                (i) => (
                  <li key={i.itemId}>
                    {i.name} ({i.views}{" "}
                    vistas)
                  </li>
                )
              )}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
