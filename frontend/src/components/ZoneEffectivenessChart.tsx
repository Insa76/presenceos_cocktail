import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type ZoneAnalyticsRow = {
  zoneId: string;
  zoneName: string;
  venueId: string;
  venueName: string;
  action: string;
  shown: number;
  executed: number;
  effectiveness: number;
};

type Props = {
  data: ZoneAnalyticsRow[];
};

export function ZoneEffectivenessChart({ data }: Props) {
  /**
   * Opcional: si en el futuro querés filtrar por acción
   * (por ahora mostramos todo junto)
   */
  const chartData = data.map((d) => ({
    ...d,
    effectivenessPercent: Math.round(d.effectiveness * 100),
  }));

  return (
    <div style={{ width: "100%", height: 320 }}>
      <ResponsiveContainer>
        <BarChart data={chartData}>
          <XAxis
            dataKey="zoneName"
            tick={{ fontSize: 12 }}
          />
          <YAxis />
          <Tooltip
            formatter={(value: number, name, props: any) => {
              if (name === "executed") {
                return [
                  value,
                  "Ejecutadas",
                ];
              }
              if (name === "shown") {
                return [
                  value,
                  "Mostradas",
                ];
              }
              if (name === "effectivenessPercent") {
                return [
                  `${value}%`,
                  "Conversión",
                ];
              }
              return [value, name];
            }}
            labelFormatter={(label, payload: any[]) => {
              const row = payload?.[0]?.payload;
              if (!row) return label;
              return `${row.venueName} — ${row.zoneName}`;
            }}
          />

          <Bar
            dataKey="shown"
            fill="#90caf9"
            name="Mostradas"
          />
          <Bar
            dataKey="executed"
            fill="#66bb6a"
            name="Ejecutadas"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
