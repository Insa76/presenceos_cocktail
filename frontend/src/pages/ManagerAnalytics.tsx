import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

/* =========================
   Tipos
========================= */

type ItemAnalytics = {
  itemId: string;
  itemName: string;
  views: number;
  isFeatured?: boolean;
};

type AnalyticsResponse = {
  generatedAt: string;
  venueId: string;
  items: ItemAnalytics[];
};

/* =========================
   Página principal
========================= */

export default function ManagerAnalytics() {
  const { venueId } = useParams();
  const [items, setItems] = useState<ItemAnalytics[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchAnalytics = () => {
    if (!venueId) return;

    fetch(
      `http://localhost:3000/analytics/menu/${venueId}?limit=10`
    )
      .then((res) => res.json())
      .then((data: AnalyticsResponse) => {
        setItems(data.items);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchAnalytics();
  }, [venueId]);

  const toggleFeatured = async (
    itemId: string,
    isFeatured: boolean
  ) => {
    await fetch(
      `http://localhost:3000/admin/menu/item/${itemId}/featured`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          isFeatured,
        }),
      }
    );

    fetchAnalytics();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Cargando analytics…
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-100 p-6 space-y-6">
      <header>
        <h1 className="text-2xl font-bold">
          Analytics de Carta
        </h1>
        <p className="text-sm text-gray-500">
          Ítems más vistos
        </p>
      </header>

      {items.length === 0 ? (
        <div className="text-gray-500">
          No hay datos suficientes todavía
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item, index) => (
            <AnalyticsItemCard
              key={item.itemId}
              item={item}
              rank={index + 1}
              onToggleFeatured={
                toggleFeatured
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}

/* =========================
   Card individual
========================= */

function AnalyticsItemCard({
  item,
  rank,
  onToggleFeatured,
}: {
  item: ItemAnalytics;
  rank: number;
  onToggleFeatured: (
    itemId: string,
    isFeatured: boolean
  ) => void;
}) {
  const isFeatured = !!item.isFeatured;

  return (
    <div className="bg-white rounded-xl shadow-sm p-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="text-lg font-bold text-gray-400">
          #{rank}
        </div>

        <div>
          <p className="font-medium">
            {item.itemName}
          </p>
          <p className="text-sm text-gray-500">
            {item.views} vistas
          </p>
        </div>
      </div>

      <button
        onClick={() =>
          onToggleFeatured(
            item.itemId,
            !isFeatured
          )
        }
        className={`text-xs px-3 py-1 rounded-full ${
          isFeatured
            ? "bg-yellow-200 text-yellow-900"
            : "bg-gray-200 text-gray-700"
        }`}
      >
        {isFeatured
          ? "⭐ Destacado"
          : "Destacar"}
      </button>
    </div>
  );
}
