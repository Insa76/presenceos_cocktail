export function TableSelector({
  tables,
  activeId,
  onSelect,
}: {
  tables: { id: string; name: string }[];
  activeId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div style={{ display: "flex", gap: 8 }}>
      {tables.map((t) => (
        <button
          key={t.id}
          onClick={() => onSelect(t.id)}
          style={{
            padding: "6px 12px",
            borderRadius: 6,
            border:
              t.id === activeId
                ? "2px solid #1976d2"
                : "1px solid #ccc",
            background:
              t.id === activeId
                ? "#e3f2fd"
                : "#fff",
          }}
        >
          {t.name}
        </button>
      ))}
    </div>
  );
}
