import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";

import { fetchOverview, fetchZones } from "../api/analytics";
import { fetchInsights } from "../api/insights";
import { fetchAlerts } from "../api/alerts";

import { useAutoRefresh } from "../hooks/useAutoRefresh";
import { DASHBOARD_REFRESH_INTERVAL } from "../config/dashboard";

import { StatCard } from "../components/StatCard";
import { WindowSelector } from "../components/WindowSelector";
import { LiveToggle } from "../components/LiveToggle";
import { InsightCard } from "../components/InsightCard";
import { AlertCard } from "../components/alerts/AlertCard";

import { ActionOverviewChart } from "../components/ActionOverviewChart";
import { ConversionChart } from "../components/ConversionChart";
import { ZoneEffectivenessChart } from "../components/ZoneEffectivenessChart";

// 🔕 BADGE
import { MutedAlertsBadge } from "../components/alerts/MutedAlertsBadge";

import {
  AnalyticsOverviewResponse,
  AnalyticsZoneResponse,
} from "../types/analytics";
import { Insight } from "../types/insights";

type Alert = {
  id: string;
  level: "INFO" | "WARNING" | "CRITICAL";
  title: string;
  description: string;
};

export default function Dashboard() {
  const navigate = useNavigate();
  // ⏱️ Ventana temporal
  const [window, setWindow] = useState("15m");

  // 🔴 Live mode
  const [isLive, setIsLive] = useState(true);

  // 📊 Data
  const [overview, setOverview] =
    useState<AnalyticsOverviewResponse | null>(null);
  const [zones, setZones] =
    useState<AnalyticsZoneResponse | null>(null);
  const [insights, setInsights] = useState<Insight[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);

  const [loading, setLoading] = useState(false);

  // 🔄 Load centralizado
  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [
        overviewData,
        zonesData,
        insightsData,
        alertsData,
      ] = await Promise.all([
        fetchOverview(window),
        fetchZones(window),
        fetchInsights(window),
        fetchAlerts(window),
      ]);

      setOverview(overviewData);
      setZones(zonesData);
      setInsights(insightsData.insights);
      setAlerts(alertsData.alerts);
    } finally {
      setLoading(false);
    }
  }, [window]);

  // 🚀 Carga inicial + cambio de ventana
  useEffect(() => {
    loadData();
  }, [loadData]);

  // 🔁 Auto-refresh
  useAutoRefresh(
    isLive,
    loadData,
    DASHBOARD_REFRESH_INTERVAL
  );

  if (!overview || !zones) {
    return <div style={{ padding: 24 }}>Cargando…</div>;
  }

  // 📌 KPIs
  const totalShown = overview.actions.reduce(
    (sum, a) => sum + a.shown,
    0
  );

  const totalExecuted = overview.actions.reduce(
    (sum, a) => sum + a.executed,
    0
  );

  const conversion =
    totalShown > 0
      ? Math.round((totalExecuted / totalShown) * 100)
      : 0;

  return (
    <div style={{ padding: 24 }}>
      {/* 🔝 TÍTULO + BADGE GLOBAL */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        <h1>PresenceOS Dashboard</h1>

        <div
  style={{
    display: "flex",
    gap: 16,
    marginTop: 16,
    marginBottom: 24,
  }}
>
  <button
  onClick={() => {
    navigate("/policastro");
  }}
>
    🍸 Policastro Demo
  </button>

  <button
  onClick={() => {
    navigate(
      "/cocktail/analytics"
    );
  }}
>
    📊 Cocktail Analytics
  </button>
</div>
        <MutedAlertsBadge />
      </div>

      {/* 🎛️ Controles */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          marginBottom: 20,
        }}
      >
        <WindowSelector
          value={window}
          onChange={setWindow}
        />
        <LiveToggle
          enabled={isLive}
          onToggle={() =>
            setIsLive((prev) => !prev)
          }
        />
        {loading && (
          <span style={{ fontSize: 12, color: "#666" }}>
            Actualizando…
          </span>
        )}
      </div>

      {/* 🚨 Alertas */}
      <h2>🚨 Alertas</h2>
      {alerts.length === 0 && (
        <p style={{ color: "#666" }}>
          Sin alertas activas.
        </p>
      )}
      {alerts.map((alert) => (
        <AlertCard key={alert.id} alert={alert} />
      ))}

      {/* 📊 KPIs */}
      <div
        style={{
          display: "flex",
          gap: 16,
          marginBottom: 32,
          marginTop: 24,
        }}
      >
        <StatCard
          title="Acciones mostradas"
          value={totalShown}
        />
        <StatCard
          title="Acciones ejecutadas"
          value={totalExecuted}
        />
        <StatCard
          title="Conversión"
          value={`${conversion}%`}
        />
      </div>

      {/* 🧠 Insights */}
      <h2>Insights automáticos</h2>
      {insights.length === 0 && (
        <p style={{ color: "#666" }}>
          No hay insights relevantes en esta ventana.
        </p>
      )}
      {insights.map((insight) => (
        <InsightCard
          key={insight.id}
          insight={insight}
        />
      ))}

      {/* 📈 Charts */}
      <h2>Acciones — Mostradas vs Ejecutadas</h2>
      <ActionOverviewChart
        data={overview.actions}
      />

      <h2>Conversión por acción</h2>
      <ConversionChart data={overview.actions} />

      <h2>Actividad por zona</h2>
      <ZoneEffectivenessChart
        data={zones.data}
      />
    </div>
  );
}
