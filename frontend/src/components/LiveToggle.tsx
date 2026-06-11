type Props = {
  enabled: boolean;
  onToggle: () => void;
};

export function LiveToggle({ enabled, onToggle }: Props) {
  return (
    <button
      onClick={onToggle}
      style={{
        padding: "6px 12px",
        borderRadius: 6,
        border: "1px solid #ccc",
        background: enabled ? "#e3f2fd" : "#fafafa",
        cursor: "pointer",
      }}
    >
      {enabled ? "🟢 Live" : "⏸ Pausado"}
    </button>
  );
}
