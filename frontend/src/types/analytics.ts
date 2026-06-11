export type AnalyticsAction = {
  action: string;
  shown: number;
  executed: number;
  effectiveness: number;
};

export type AnalyticsOverviewResponse = {
  generatedAt: string;
  actions: AnalyticsAction[];
};

export type AnalyticsZoneRow = {
  zoneId: string;
  zoneName: string;
  venueId: string;
  venueName: string;
  action: string;
  shown: number;
  executed: number;
  effectiveness: number;
};

export type AnalyticsZoneResponse = {
  generatedAt: string;
  data: AnalyticsZoneRow[];
};
