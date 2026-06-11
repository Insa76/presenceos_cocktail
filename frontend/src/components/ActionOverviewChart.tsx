import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

type Row = {
  action: string;
  shown: number;
  executed: number;
};

export function ActionOverviewChart({
  data,
}: {
  data: Row[];
}) {
  return (
    <div style={{ width: "100%", height: 300 }}>
      <ResponsiveContainer>
        <BarChart data={data}>
          <XAxis dataKey="action" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="shown" fill="#8884d8" name="Mostradas" />
          <Bar
            dataKey="executed"
            fill="#82ca9d"
            name="Ejecutadas"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
