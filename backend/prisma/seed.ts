import { PrismaClient } from "@prisma/client";
import process from "node:process";

const prisma = new PrismaClient();


async function main() {

  console.log("🌱 Seeding Policastro...");

  const venue = await prisma.venue.upsert({
    where: {
      name: "Policastro",
    },
    update: {},
    create: {
      name: "Policastro",
      timezone: "America/Argentina/Buenos_Aires",
    },
  });

  //
  // Mesas
  //

  for (let i = 1; i <= 5; i++) {

    const zone = await prisma.zone.create({
      data: {
        name: `Mesa ${i}`,
        venueId: venue.id,
      },
    });

    await prisma.touchpoint.create({
      data: {
        code: `MESA${i}`,
        type: "QR",
        zoneId: zone.id,
      },
    });

  }

  //
  // Menú principal
  //

  const menu = await prisma.menu.create({
    data: {
      venueId: venue.id,
      name: "Carta Principal",
      isActive: true,
    },
  });

  //
  // Categorías
  //

  const clasicos =
    await prisma.menuCategory.create({
      data: {
        menuId: menu.id,
        name: "CLASICOS",
        order: 1,
      },
    });

  const autor =
    await prisma.menuCategory.create({
      data: {
        menuId: menu.id,
        name: "DE AUTOR",
        order: 2,
      },
    });

  //
  // Clásicos
  //

  const negroni =
    await prisma.menuItem.create({
      data: {
        categoryId: clasicos.id,
        name: "NEGRONI",
        description:
          "Gin, Vermouth Rosso, Campari",
        price: 7000,
        type: "DRINK",
      },
    });

  const mojito =
    await prisma.menuItem.create({
      data: {
        categoryId: clasicos.id,
        name: "MOJITO",
        description:
          "Ron blanco, limón, menta",
        price: 8000,
        type: "DRINK",
      },
    });

  const oldFashioned =
    await prisma.menuItem.create({
      data: {
        categoryId: clasicos.id,
        name: "OLD FASHIONED",
        description:
          "Bourbon, azúcar y angostura",
        price: 8000,
        type: "DRINK",
      },
    });

  //
  // Autor
  //

  const argentonic =
    await prisma.menuItem.create({
      data: {
        categoryId: autor.id,
        name: "ARGENTONIC",
        description:
          "Gin, mate cocido, tónica",
        price: 8000,
        type: "DRINK",
      },
    });

  const fecaYBochas =
    await prisma.menuItem.create({
      data: {
        categoryId: autor.id,
        name: "FECA Y BOCHAS",
        description:
          "Café, naranja, nueces",
        price: 8000,
        type: "DRINK",
      },
    });

  //
  // Tags
  //

  await prisma.menuItemTag.createMany({
    data: [

      {
        itemId: negroni.id,
        tag: "intense",
      },
      {
        itemId: negroni.id,
        tag: "bitter",
      },
      {
        itemId: negroni.id,
        tag: "classic",
      },
      {
        itemId: negroni.id,
        tag: "gin",
      },

      {
        itemId: mojito.id,
        tag: "refreshing",
      },
      {
        itemId: mojito.id,
        tag: "sweet",
      },
      {
        itemId: mojito.id,
        tag: "rum",
      },

      {
        itemId: oldFashioned.id,
        tag: "intense",
      },
      {
        itemId: oldFashioned.id,
        tag: "classic",
      },
      {
        itemId: oldFashioned.id,
        tag: "whisky",
      },

      {
        itemId: argentonic.id,
        tag: "refreshing",
      },
      {
        itemId: argentonic.id,
        tag: "herbal",
      },
      {
        itemId: argentonic.id,
        tag: "signature",
      },

      {
        itemId: fecaYBochas.id,
        tag: "coffee",
      },
      {
        itemId: fecaYBochas.id,
        tag: "intense",
      },
      {
        itemId: fecaYBochas.id,
        tag: "signature",
      },

    ],
  });

  console.log(
    "✅ Policastro cargado correctamente"
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });