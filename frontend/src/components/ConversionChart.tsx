import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type Row = {
  action: string;
  effectiveness: number;
};

export function ConversionChart({
  data,
}: {
  data: Row[];
}) {
  const formatted = data.map((d) => ({
    ...d,
    effectiveness: Math.round(d.effectiveness * 100),
  }));

  return (
    <div style={{ width: "100%", height: 250 }}>
      <ResponsiveContainer>
        <BarChart data={formatted}>
          <XAxis dataKey="action" />
          <YAxis unit="%" />
          <Tooltip />
          <Bar
            dataKey="effectiveness"
            fill="#ff9800"
            name="Conversión %"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
