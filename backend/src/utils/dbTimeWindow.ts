import { prisma } from "../config/prisma.js";

export async function getSinceDateFromDB(
  window?: string
): Promise<Date> {
  let interval = "24 minutes";

  switch (window) {
    case "15m":
      interval = "15 minutes";
      break;
    case "1h":
      interval = "1 hour";
      break;
    case "24h":
      interval = "24 hours";
      break;
  }

  const result = await prisma.$queryRaw<
    { since: Date }[]
  >`
    SELECT clock_timestamp() - INTERVAL '${interval}' AS since
  `;

  return result[0].since;
}


