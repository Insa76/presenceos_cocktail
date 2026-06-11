type Props = {
  venueName?: string;
};

export default function StaffHeader({
  venueName = "Staff Board",
}: Props) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-xl font-semibold">
          🍽 {venueName}
        </h1>
        <p className="text-sm text-gray-500">
          Estado en tiempo real de las mesas
        </p>
      </div>

      <div className="text-xs text-gray-400">
        Actualización automática
      </div>
    </div>
  );
}
