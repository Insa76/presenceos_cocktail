export function ActionsTable({ rows }: { rows: any[] }) {
  return (
    <div className="bg-white rounded-xl shadow p-4">
      <h3 className="font-semibold mb-2">
        Acciones por zona
      </h3>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-gray-500">
            <th>Zona</th>
            <th>Acción</th>
            <th>Mostradas</th>
            <th>Ejecutadas</th>
            <th>Efectividad</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t">
              <td>{r.zoneName}</td>
              <td>{r.action}</td>
              <td>{r.shown}</td>
              <td>{r.executed}</td>
              <td>{(r.effectiveness * 100).toFixed(0)}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
