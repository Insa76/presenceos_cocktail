import { useQuery } from "@tanstack/react-query";

export function useMutedAlertsBadge() {
  const { data } = useQuery({
    queryKey: ["muted-alerts-active-count"],
    queryFn: async () => {
      const res = await fetch(
        "http://localhost:3000/alerts/muted/active/count"
      );
      return res.json();
    },
    refetchInterval: 30_000, // live
  });

  return {
    count: data?.active ?? 0,
  };
}
