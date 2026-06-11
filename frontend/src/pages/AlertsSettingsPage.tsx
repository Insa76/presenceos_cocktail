import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { AlertRule } from "../types/alerts";
import { VenueAlertMute } from "../types/alerts";

import { AlertRuleCard } from "../components/alerts/AlertRuleCard";
import { VenueMuteScheduleEditor } from "../components/alerts/VenueMuteScheduleEditor";

import { fetchAlertRules } from "../api/alertRules";
import {
  fetchVenueMutes,
  updateVenueMute,
} from "../api/alerts";

import { useVenue } from "../hooks/useVenue";

export default function AlertsSettingsPage() {
  const { venueId } = useVenue();
  const queryClient = useQueryClient();

  /**
   * 🔔 Reglas de alertas
   */
  const { data: rules = [] } = useQuery<AlertRule[]>({
    queryKey: ["alertRules", venueId],
    queryFn: () => fetchAlertRules(venueId),
    enabled: Boolean(venueId),
  });

  /**
   * 🔕 Horarios de mute
   */
  const { data: mutes = [] } = useQuery<VenueAlertMute[]>({
    queryKey: ["venueMutes", venueId],
    queryFn: () => fetchVenueMutes(venueId),
    enabled: Boolean(venueId),
  });

  const updateMuteMutation = useMutation({
    mutationFn: updateVenueMute,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["venueMutes", venueId],
      });
    },
  });

  return (
    <div className="space-y-10">
      <h1 className="text-xl font-bold">Alertas & Configuración</h1>

      {/* =========================
          🔔 REGLAS DE ALERTAS
         ========================= */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Reglas de alertas</h2>

        {rules.length === 0 && (
          <p className="text-sm text-gray-500">No hay reglas configuradas.</p>
        )}

        <div className="space-y-4">
          {rules.map((rule) => (
            <AlertRuleCard key={rule.id} rule={rule} />
          ))}
        </div>
      </section>

      {/* =========================
          🔕 HORARIOS DE SILENCIO
         ========================= */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Horarios de silencio</h2>

        <p className="text-sm text-gray-600">
          Durante estos horarios no se enviarán alertas para este venue.
        </p>

        {mutes.length === 0 && (
          <p className="text-sm text-gray-500">
            No hay horarios de silencio configurados.
          </p>
        )}

        <div className="space-y-3">
          {mutes.map((mute) => (
            <VenueMuteScheduleEditor
              key={mute.id}
              mute={mute}
              onSave={(updatedMute) => updateMuteMutation.mutate(updatedMute)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
