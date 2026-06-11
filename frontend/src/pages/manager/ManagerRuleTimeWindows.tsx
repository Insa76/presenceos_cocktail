import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

type MenuItemType = "DRINK" | "FOOD";

type TimeWindow = {
  id?: string;
  startHour: number;
  endHour: number;
  featureThreshold: number;
  unfeatureThreshold: number;
  appliesToTypes: MenuItemType[];
  isEnabled: boolean;
};

export default function ManagerRuleTimeWindows() {
  const { venueId } = useParams();
  const [windows, setWindows] =
    useState<TimeWindow[]>([]);
  const [loading, setLoading] =
    useState(true);

  // 🔄 Cargar franjas existentes
  useEffect(() => {
    fetch(
      `http://localhost:3000/manager/${venueId}/rules`
    )
      .then((res) => res.json())
      .then((data) => {
        setWindows(
          data.autoFeature.timeWindows ?? []
        );
        setLoading(false);
      });
  }, [venueId]);

  // ➕ Agregar franja
  const addWindow = () => {
    setWindows([
      ...windows,
      {
        startHour: 18,
        endHour: 21,
        featureThreshold: 10,
        unfeatureThreshold: 5,
        appliesToTypes: ["DRINK"],
        isEnabled: true,
      },
    ]);
  };

  // 💾 Guardar franjas
  const save = async () => {
    await fetch(
      `http://localhost:3000/manager/${venueId}/rules/time-windows`,
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({ windows }),
      }
    );

    alert("Franjas horarias guardadas");
  };

  if (loading) {
    return (
      <div className="p-6 text-gray-500">
        Cargando franjas…
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-100 p-6 space-y-6">
      <h1 className="text-2xl font-bold">
        Franjas horarias por tipo de ítem
      </h1>

      {windows.length === 0 && (
        <div className="text-gray-500">
          No hay franjas configuradas
        </div>
      )}

      <div className="space-y-4">
        {windows.map((w, index) => (
          <div
            key={index}
            className="bg-white p-4 rounded-xl shadow space-y-3"
          >
            {/* Activar / desactivar */}
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={w.isEnabled}
                onChange={(e) => {
                  const copy = [...windows];
                  copy[index].isEnabled =
                    e.target.checked;
                  setWindows(copy);
                }}
              />
              <span>Franja activa</span>
            </label>

            {/* Horario */}
            <div className="flex items-center gap-2">
              <span>De</span>
              <input
                type="number"
                min={0}
                max={23}
                value={w.startHour}
                onChange={(e) => {
                  const copy = [...windows];
                  copy[index].startHour =
                    Number(e.target.value);
                  setWindows(copy);
                }}
                className="border rounded px-2 py-1 w-16"
              />
              <span>a</span>
              <input
                type="number"
                min={0}
                max={23}
                value={w.endHour}
                onChange={(e) => {
                  const copy = [...windows];
                  copy[index].endHour =
                    Number(e.target.value);
                  setWindows(copy);
                }}
                className="border rounded px-2 py-1 w-16"
              />
              <span>hs</span>
            </div>

            {/* Tipos de ítem */}
            <div>
              <label className="text-sm block mb-1">
                Aplica a
              </label>
              <select
                multiple
                value={w.appliesToTypes}
                onChange={(e) => {
                  const values = Array.from(
                    e.target.selectedOptions
                  ).map(
                    (o) =>
                      o.value as MenuItemType
                  );

                  const copy = [...windows];
                  copy[index].appliesToTypes =
                    values;
                  setWindows(copy);
                }}
                className="border rounded px-2 py-1 w-full"
              >
                <option value="DRINK">
                  Tragos
                </option>
                <option value="FOOD">
                  Comida
                </option>
              </select>
            </div>

            {/* Thresholds */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm">
                  Destacar si vistas ≥
                </label>
                <input
                  type="number"
                  value={w.featureThreshold}
                  onChange={(e) => {
                    const copy = [...windows];
                    copy[index].featureThreshold =
                      Number(e.target.value);
                    setWindows(copy);
                  }}
                  className="border rounded px-2 py-1 w-full"
                />
              </div>

              <div>
                <label className="text-sm">
                  Quitar destacado si
                  vistas &lt;
                </label>
                <input
                  type="number"
                  value={
                    w.unfeatureThreshold
                  }
                  onChange={(e) => {
                    const copy = [...windows];
                    copy[index].unfeatureThreshold =
                      Number(e.target.value);
                    setWindows(copy);
                  }}
                  className="border rounded px-2 py-1 w-full"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-3">
        <button
          onClick={addWindow}
          className="border px-4 py-2 rounded"
        >
          + Agregar franja
        </button>

        <button
          onClick={save}
          className="bg-black text-white px-4 py-2 rounded"
        >
          Guardar cambios
        </button>
      </div>
    </div>
  );
}
