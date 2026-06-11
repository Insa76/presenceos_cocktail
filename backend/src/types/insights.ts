export type InsightLevel = "INFO" | "WARNING" | "CRITICAL";

export type Insight = {
  id: string;
  level: InsightLevel;
  title: string;
  description: string;
  context?: Record<string, any>;
};
