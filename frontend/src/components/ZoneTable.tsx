import { AnalyticsZoneRow } from "../types/analytics";

export function ZoneTable({
  rows,
}: {
  rows: AnalyticsZoneRow[];
}) {
  return (
    <table>
      <thead>
        <tr>
          <th>Zone</th>
          <th>Action</th>
          <th>Shown</th>
          <th>Executed</th>
          <th>Effectiveness</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>
            <td>{r.zoneId.slice(0, 6)}</td>
            <td>{r.action}</td>
            <td>{r.shown}</td>
            <td>{r.executed}</td>
            <td>
              {(r.effectiveness * 100).toFixed(0)}%
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
