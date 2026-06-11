export type AlertRule = {
  id: string;
  title: string;
  description: string;
  level: "INFO" | "WARNING" | "CRITICAL";
  enabled: boolean;
  threshold?: number;
};

export type VenueAlertMute = {
  id: string;
  venueId: string;
  startTime: string; // "23:00"
  endTime: string;   // "08:00"
  days: number[];    // 0–6
  enabled: boolean;
};