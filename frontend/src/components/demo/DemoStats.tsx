type Props = {
  shown: number;
  executed: number;
};

export function DemoStats({ shown, executed }: Props) {
  const conversion =
    shown > 0
      ? Math.round((executed / shown) * 100)
      : 0;

  return (
    <div
      style={{
        display: "flex",
        gap: 16,
        marginTop: 24,
      }}
    >
      <Stat
        title="Acciones mostradas"
        value={shown}
      />
      <Stat
        title="Acciones ejecutadas"
        value={executed}
      />
      <Stat
        title="Conversión"
        value={`${conversion}%`}
      />
    </div>
  );
}

function Stat({
  title,
  value,
}: {
  title: string;
  value: string | number;
}) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: 8,
        padding: 16,
        minWidth: 160,
      }}
    >
      <div
        style={{
          fontSize: 12,
          color: "#666",
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontSize: 28,
          fontWeight: "bold",
        }}
      >
        {value}
      </div>
    </div>
  );
}
