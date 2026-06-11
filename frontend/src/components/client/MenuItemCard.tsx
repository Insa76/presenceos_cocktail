type PromoCTA = {
  label: string;
  action: "CLICK_PROMO" | "VIEW_PROMO_ITEM";
};

type MenuItem = {
  id: string;
  name: string;
  description?: string;
  price: number;
  imageUrl?: string;
  isFeatured: boolean;
  promoLabel?: string | null;
  promoCTA?: PromoCTA | null;
};

export default function MenuItemCard({
  item,
  onPromoAction,
}: {
  item: MenuItem;
  onPromoAction: (
    action: PromoCTA["action"],
    itemId: string
  ) => void;
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-4 flex gap-4">
      {/* Imagen */}
      {item.imageUrl && (
        <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0 bg-neutral-100">
          <img
            src={item.imageUrl}
            alt={item.name}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Info */}
      <div className="flex-1">
        <div className="flex justify-between items-start">
          <h3 className="font-medium text-sm text-neutral-900">
            {item.name}
          </h3>
          <span className="text-sm font-semibold">
            ${item.price.toLocaleString()}
          </span>
        </div>

        {item.description && (
          <p className="mt-1 text-xs text-neutral-500">
            {item.description}
          </p>
        )}

        {/* Badges */}
        <div className="flex gap-2 mt-2 flex-wrap">
          {item.isFeatured && (
            <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded-full">
              ⭐ Recomendado
            </span>
          )}
        </div>

        {/* CTA Promo */}
        {item.promoCTA && (
          <button
            onClick={() =>
              onPromoAction(
                item.promoCTA!.action,
                item.id
              )
            }
            className="mt-3 text-xs bg-black text-white px-4 py-2 rounded-lg"
          >
            {item.promoCTA.label}
          </button>
        )}
      </div>
    </div>
  );
}
