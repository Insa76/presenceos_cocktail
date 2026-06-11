import { useQuery } from "@tanstack/react-query";

export function useZoneLogs(zoneId?: string) {
  const { data, isLoading } = useQuery({
    queryKey: ["zone-logs", zoneId],
    enabled: Boolean(zoneId),
    queryFn: async () => {
      const res = await fetch(
        `http://localhost:3000/staff/zones/${zoneId}/logs`
      );
      return res.json();
    },
  });

  return {
    logs: data?.logs ?? [],
    loading: isLoading,
  };
}
