import { useAnimatedNumber } from "../../hooks/useAnimatedNumber";

export function AnimatedMetricCard({
  title,
  value,
  suffix = "%",
  highlight = false,
}: {
  title: string;
  value: number;
  suffix?: string;
  highlight?: boolean;
}) {
  const animated = useAnimatedNumber(value);

  return (
    <div
      style={{
        background: highlight
          ? "linear-gradient(135deg, #005c4b, #0b8457)"
          : "#1f2c33",
        borderRadius: 18,
        padding: 24,
        minWidth: 220,
        color: "#e9edef",
        boxShadow: highlight
          ? "0 0 0 1px rgba(0,255,180,0.4)"
          : "none",
      }}
    >
      <div
        style={{
          fontSize: 14,
          opacity: 0.7,
          marginBottom: 8,
        }}
      >
        {title}
      </div>

      <div
        style={{
          fontSize: 42,
          fontWeight: 700,
          letterSpacing: -1,
        }}
      >
        {animated}
        {suffix}
      </div>
    </div>
  );
}
