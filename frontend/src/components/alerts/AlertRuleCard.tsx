type AlertRule = {
  id: string;
  title: string;
  description: string;
  level: "INFO" | "WARNING" | "CRITICAL";
  enabled: boolean;
  threshold?: number;
};

type AlertRuleCardProps = {
  rule: AlertRule;
};

export function AlertRuleCard({ rule }: AlertRuleCardProps) {
  return (
    <div className="rounded-lg border p-4 bg-white shadow-sm">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-semibold text-sm">
          {rule.title}
        </h3>

        <span
          className={`text-xs px-2 py-1 rounded ${
            rule.level === "CRITICAL"
              ? "bg-red-100 text-red-700"
              : rule.level === "WARNING"
              ? "bg-yellow-100 text-yellow-700"
              : "bg-blue-100 text-blue-700"
          }`}
        >
          {rule.level}
        </span>
      </div>

      <p className="text-sm text-gray-600 mb-3">
        {rule.description}
      </p>

      {rule.threshold !== undefined && (
        <p className="text-xs text-gray-500">
          Threshold: {rule.threshold}
        </p>
      )}

      <div className="mt-3">
        <span
          className={`text-xs font-medium ${
            rule.enabled
              ? "text-green-600"
              : "text-gray-400"
          }`}
        >
          {rule.enabled ? "Activa" : "Desactivada"}
        </span>
      </div>
    </div>
  );
}
