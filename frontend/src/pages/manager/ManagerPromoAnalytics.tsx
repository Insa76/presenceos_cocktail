import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

type PromoAnalytics = {
  promoType: string;
  itemId: string;
  itemName: string;
  impressions: number;
  clicks: number;
  conversionRate: number;
};

export default function ManagerPromoAnalytics() {
  const { venueId } = useParams();
  const [data, setData] = useState<
    PromoAnalytics[]
  >([]);

  useEffect(() => {
    fetch(
      `http://localhost:3000/analytics/promos/${venueId}`
    )
      .then((res) => res.json())
      .then((res) => setData(res.promos));
  }, [venueId]);

  return (
    <div className="min-h-screen bg-neutral-100 p-6 space-y-6">
      <h1 className="text-2xl font-bold">
        Conversión de promos
      </h1>

      <div className="bg-white rounded-xl shadow p-4">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b">
              <th>Promo</th>
              <th>Ítem</th>
              <th>Vistas</th>
              <th>Clicks</th>
              <th>Conversión</th>
            </tr>
          </thead>
          <tbody>
            {data.map((p) => (
              <tr
                key={`${p.promoType}-${p.itemId}`}
                className="border-b"
              >
                <td>{p.promoType}</td>
                <td>{p.itemName}</td>
                <td>{p.impressions}</td>
                <td>{p.clicks}</td>
                <td>
                  {(p.conversionRate *
                    100
                  ).toFixed(1)}
                  %
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
