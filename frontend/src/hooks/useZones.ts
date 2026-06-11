import { useEffect, useState } from "react";

export type ZoneStatus =
  | "FREE"
  | "OCCUPIED"
  | "REQUESTED_BILL"
  | "PAYMENT_PENDING"
  | "PAID_UNCONFIRMED"
  | "READY_TO_CLEAR";

export type StaffZone = {
  id: string;
  name: string;
  status: ZoneStatus;
  statusAt: string;
  venue: {
    id: string;
    name: string;
  };
};

type StaffZonesResponse = {
  generatedAt: string;
  zones: StaffZone[];
};

const POLL_INTERVAL = 10_000; // 10s

export function useZones() {
  const [zones, setZones] = useState<StaffZone[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchZones = async () => {
    try {
      const res = await fetch(
        "http://localhost:3000/staff/zones"
      );

      if (!res.ok) {
        throw new Error("Failed to fetch zones");
      }

      const data: StaffZonesResponse = await res.json();
      setZones(data.zones);
    } catch (err) {
      console.error("❌ useZones error", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchZones();

    const interval = setInterval(fetchZones, POLL_INTERVAL);
    return () => clearInterval(interval);
  }, []);

  return {
    zones,
    loading,
    refetch: fetchZones,
  };
}
