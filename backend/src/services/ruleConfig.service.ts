import { prisma } from "../config/prisma.js";
import { RuleType } from "@prisma/client";

export async function getAutoFeatureRule(
  venueId: string
) {
  return prisma.ruleConfig.findUnique({
    where: {
      venueId_type: {
        venueId,
        type: RuleType.AUTO_FEATURE_ITEM,
      },
    },
  });
}

export async function upsertAutoFeatureRule(
  venueId: string,
  data: {
    isEnabled: boolean;
    featureThreshold: number;
    unfeatureThreshold: number;
    updatedBy?: string;
  }
) {
  return prisma.ruleConfig.upsert({
    where: {
      venueId_type: {
        venueId,
        type: RuleType.AUTO_FEATURE_ITEM,
      },
    },
    create: {
      venueId,
      type: RuleType.AUTO_FEATURE_ITEM,
      ...data,
    },
    update: {
      ...data,
    },
  });
}
