import { DemoTable } from "../../types/demoTable";

export function TableComparison({
  tables,
}: {
  tables: DemoTable[];
}) {
  return (
    <div style={{ marginTop: 24 }}>
      <h3>🆚 Comparación de mesas</h3>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr>
            <th>Mesa</th>
            <th>Acciones</th>
            <th>Interacciones</th>
            <th>Conversión</th>
          </tr>
        </thead>
        <tbody>
          {tables.map((t) => {
            const shown = t.actions.length;
            const executed =
              t.interactions.length;
            const conversion =
              shown > 0
                ? Math.round(
                    (executed / shown) *
                      100
                  )
                : 0;

            return (
              <tr key={t.id}>
                <td>{t.name}</td>
                <td>{shown}</td>
                <td>{executed}</td>
                <td>{conversion}%</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
