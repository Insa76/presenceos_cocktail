type Severity = "LOW" | "MEDIUM" | "HIGH";

type Zone = {
  id: string;
  name: string;
  status: string;
  minutesInStatus: number;
  severity: Severity;
  suggestedAction: string | null;
};

export default function StaffZoneCard({
  zone,
  onAction,
  disabled,
}: {
  zone: Zone;
  onAction: (zoneId: string) => void;
  disabled?: boolean;
}) {
  const isHigh = zone.severity === "HIGH";
  const isMedium = zone.severity === "MEDIUM";

  return (
    <div
      className={[
        "border-l-4 rounded-xl shadow-sm p-4 bg-white",
        isHigh && "border-red-500 bg-red-50",
        isMedium && "border-yellow-400",
        !isHigh && !isMedium && "border-neutral-200",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-semibold text-lg">
            {zone.name}
          </h3>
          <p className="text-sm text-neutral-600">
            Estado: {zone.status}
          </p>
        </div>

        <span
          className={`text-sm font-semibold ${
            isHigh
              ? "text-red-600"
              : "text-neutral-700"
          }`}
        >
          {zone.minutesInStatus} min
        </span>
      </div>

      {zone.suggestedAction && (
        <div className="mt-3 flex items-center justify-between">
          <span className="text-sm text-neutral-700">
            👉 {zone.suggestedAction}
          </span>

          <button
            disabled={disabled}
            onClick={() => onAction(zone.id)}
            className={`ml-3 px-4 py-2 rounded-lg text-sm font-medium ${
              disabled
                ? "bg-neutral-200 text-neutral-400"
                : "bg-black text-white"
            }`}
          >
            Resolver
          </button>
        </div>
      )}
    </div>
  );
}
