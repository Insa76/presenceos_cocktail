import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function ManagerPromoAB() {
  const { venueId } = useParams();
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    fetch(
      `http://localhost:3000/analytics/promos/ab/${venueId}`
    )
      .then((r) => r.json())
      .then((d) => setData(d.results));
  }, [venueId]);

  return (
    <div className="p-6 bg-neutral-100 min-h-screen">
      <h1 className="text-2xl font-bold">
        A/B Testing de Promos
      </h1>

      <div className="bg-white rounded-xl shadow p-4 mt-4">
        <table className="w-full text-sm">
          <thead>
            <tr>
              <th>Variante</th>
              <th>Impresiones</th>
              <th>Clicks</th>
              <th>CTR</th>
            </tr>
          </thead>
          <tbody>
            {data.map((v) => (
              <tr key={v.variantId}>
                <td>{v.promoLabel}</td>
                <td>{v.impressions}</td>
                <td>{v.clicks}</td>
                <td>{v.isActive ? "🧪 Activo" : "🏆 Finalizado"}</td>
                <td>
                  {(v.ctr * 100).toFixed(1)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
