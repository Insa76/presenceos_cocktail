type Props = {
  value: string;
  onChange: (v: string) => void;
};

export function WindowSelector({ value, onChange }: Props) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="15m">Últimos 15m</option>
      <option value="1h">Última 1h</option>
      <option value="24h">Últimas 24h</option>
    </select>
  );
}
