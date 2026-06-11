import { v4 as uuid } from "uuid";

export const clientMock = {
  venue: {
    id: "venue-demo-1",
    name: "La Esquina",
  },

  zone: {
    id: "zone-4",
    name: "Mesa 4",
  },

  context: {
    promoBanner: {
      type: "HAPPY_HOUR",
      title: "🍻 Happy Hour activo",
      message: "Tragos destacados por tiempo limitado",
    },
  },

  categories: [
    {
      id: uuid(),
      name: "Tragos",
      items: [
        {
          id: uuid(),
          name: "Gin Tonic",
          description: "Ginebra, tónica y lima",
          price: 4500,
          isFeatured: true,
          promoLabel: "Happy Hour 🍻",
          promoCTA: {
            label: "Pedilo ahora",
            action: "CLICK_PROMO",
          },
        },
        {
          id: uuid(),
          name: "Negroni",
          description: "Gin, Campari y vermut rojo",
          price: 5200,
          isFeatured: false,
        },
      ],
    },
    {
      id: uuid(),
      name: "Comidas",
      items: [
        {
          id: uuid(),
          name: "Hamburguesa clásica",
          description: "Carne, queso, lechuga y tomate",
          price: 6800,
          isFeatured: true,
          promoLabel: "🔥 Más pedido ahora",
          promoCTA: {
            label: "Ver por qué lo eligen",
            action: "VIEW_PROMO_ITEM",
          },
        },
      ],
    },
  ],
};
