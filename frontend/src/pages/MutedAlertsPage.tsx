import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { MutedAlertCard } from "../components/alerts/MutedAlertCard";

type MutedAlert = {
  id: string;
  startTime: string;
  endTime: string;
  enabled: boolean;
  ruleKey?: string | null;
  venue?: {
    name: string;
  };
};

export default function MutedAlertsPage() {
  const queryClient = useQueryClient();

  /**
   * 📥 Obtener alertas silenciadas
   */
  const { data, isLoading } = useQuery<{
    mutes: MutedAlert[];
  }>({
    queryKey: ["muted-alerts"],
    queryFn: async () => {
      const res = await fetch(
        "http://localhost:3000/alerts/muted/all"
      );
      if (!res.ok) {
        throw new Error("Error fetching muted alerts");
      }
      return res.json();
    },
    refetchInterval: 60_000, // auto-refresh
  });

  /**
   * 🔕 Desmutear ahora
   */
  const disableMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(
        `http://localhost:3000/alerts/muted/${id}/disable`,
        { method: "POST" }
      );
      if (!res.ok) {
        throw new Error("Error disabling mute");
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["muted-alerts"],
      });
    },
  });

  /**
   * 🔔 Reactivar
   */
  const enableMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(
        `http://localhost:3000/alerts/muted/${id}/enable`,
        { method: "POST" }
      );
      if (!res.ok) {
        throw new Error("Error enabling mute");
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["muted-alerts"],
      });
    },
  });

  if (isLoading) {
    return <div>Cargando alertas silenciadas...</div>;
  }

  const mutes = data?.mutes ?? [];

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-bold">
        🔕 Alertas silenciadas
      </h1>

      {mutes.length === 0 && (
        <div className="text-sm text-gray-500">
          No hay alertas silenciadas actualmente.
        </div>
      )}

      {mutes.map((mute) => (
        <MutedAlertCard
          key={mute.id}
          mute={mute}
          onDisable={(id) =>
            disableMutation.mutate(id)
          }
          onEnable={(id) =>
            enableMutation.mutate(id)
          }
        />
      ))}
    </div>
  );
}
