import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export function EffectivenessBarChart({ data }: { data: any[] }) {
  return (
    <div className="bg-white rounded-xl shadow p-4 h-64">
      <h3 className="font-semibold mb-2">Efectividad por acción</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="action" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="effectiveness" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
