import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import MenuItemCard from "../../components/client/MenuItemCard";
import { useNavigate } from "react-router-dom";

/* =========================
   Tipos
========================= */

type ContextAction = {
  content: { title: string };
  action: { type: string };
};

type ContextResponse = {
  context: {
    primary?: ContextAction;
    secondary?: ContextAction;
  };
};

type MenuItem = {
  id: string;
  name: string;
  description?: string;
  price: number;
  imageUrl?: string;
  isFeatured: boolean;
  promoLabel?: string | null;
  promoCTA?: {
    label: string;
    action: "CLICK_PROMO" | "VIEW_PROMO_ITEM";
  } | null;
};

type MenuCategory = {
  id: string;
  name: string;
  items: MenuItem[];
};

type Menu = {
  id: string;
  name: string;
  categories: MenuCategory[];
};

/* =========================
   Página Cliente
========================= */

export default function MenuExperience() {
  const { venueId } = useParams();
  const [menu, setMenu] = useState<Menu | null>(null);
  const [context, setContext] =
    useState<ContextResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const sessionIdRef = useRef<string | null>(null);

  useEffect(() => {
    let sessionId =
      localStorage.getItem("presenceos_session");

    if (!sessionId) {
      sessionId = crypto.randomUUID();
      localStorage.setItem(
        "presenceos_session",
        sessionId
      );
    }

    sessionIdRef.current = sessionId;

    if (!venueId) return;

    Promise.all([
      fetch(`http://localhost:3000/menu/${venueId}`)
        .then((res) => res.json())
        .then(setMenu),

      fetch(
        `http://localhost:3000/context/${sessionId}`
      )
        .then((res) => res.json())
        .then(setContext),
    ]).finally(() => setLoading(false));
  }, [venueId]);

  const handlePromoAction = async (
    action: "CLICK_PROMO" | "VIEW_PROMO_ITEM",
    itemId: string
  ) => {
    const sessionId = sessionIdRef.current;
    if (!sessionId) return;

    await fetch(
      "http://localhost:3000/interaction",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          sessionId,
          type: action,
          metadata: { itemId },
        }),
      }
    );
  };

  const performContextAction = async (
  actionType: string
) => {
  const sessionId = sessionIdRef.current;
  if (!sessionId) return;

  // 👉 Si es pedir cuenta, ir al resumen
  if (actionType === "REQUEST_BILL") {
    navigate(`/experience/${venueId}/summary`);
    return;
  }

  // 👉 Otras acciones se ejecutan normal
  await fetch("http://localhost:3000/interaction", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      sessionId,
      type: actionType,
    }),
  });

  // Refrescar contexto
  const res = await fetch(
    `http://localhost:3000/context/${sessionId}`
  );
  const updatedContext = await res.json();
  setContext(updatedContext);
};

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-neutral-500">
        Cargando…
      </div>
    );
  }

  if (!menu || !menu.categories) {
    return (
      <div className="min-h-screen flex items-center justify-center text-neutral-500">
        Carta no disponible
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-100 pb-32">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white border-b border-neutral-200">
        <div className="max-w-xl mx-auto px-4 py-4">
          <h1 className="text-xl font-semibold tracking-tight">
            {menu.name}
          </h1>
        </div>
      </header>

      {/* CTA audible */}
      <div className="max-w-xl mx-auto px-4 mt-4">
        <button className="w-full flex items-center justify-center gap-2 border border-neutral-300 rounded-lg py-3 text-sm font-medium bg-white hover:bg-neutral-50">
          🔊 Escuchar menú
        </button>
      </div>

      {/* Carta */}
      <main className="max-w-xl mx-auto px-4 space-y-8 mt-6">
        {menu.categories.map((category) => (
          <section key={category.id}>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-500">
              {category.name}
            </h2>

            <div className="space-y-3">
              {category.items.map((item) => (
                <MenuItemCard
                  key={item.id}
                  item={item}
                  onPromoAction={handlePromoAction}
                />
              ))}
            </div>
          </section>
        ))}
      </main>

      {/* Barra contextual */}
      {context?.context && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-200">
          <div className="max-w-xl mx-auto px-4 py-3 flex gap-3">
            {context.context.secondary && (
              <button
                onClick={() =>
                  performContextAction(
                    context.context.secondary!.action
                      .type
                  )
                }
                className="flex-1 border border-neutral-300 rounded-lg py-3 text-sm"
              >
                {
                  context.context.secondary.content
                    .title
                }
              </button>
            )}

            {context.context.primary && (
              <button
                onClick={() =>
                  performContextAction(
                    context.context.primary!.action
                      .type
                  )
                }
                className="flex-1 bg-black text-white rounded-lg py-3 text-sm font-semibold"
              >
                {
                  context.context.primary.content
                    .title
                }
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
