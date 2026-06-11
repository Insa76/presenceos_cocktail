type Props = {
  title: string;
  value: number | string;
};

export function StatCard({ title, value }: Props) {
  return (
    <div style={{
      border: "1px solid #ddd",
      borderRadius: 8,
      padding: 16,
      minWidth: 160
    }}>
      <div style={{ fontSize: 12, color: "#666" }}>
        {title}
      </div>
      <div style={{ fontSize: 28, fontWeight: 600 }}>
        {value}
      </div>
    </div>
  );
}
