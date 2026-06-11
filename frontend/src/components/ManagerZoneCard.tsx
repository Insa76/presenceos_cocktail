type Zone = {
  id: string;
  name: string;
  status: string;
  minutesInStatus: number;
};

export default function ManagerZoneCard({
  zone,
}: {
  zone: Zone;
}) {
  return (
    <div className="border-l-4 border-red-500 bg-red-50 rounded-xl p-4 shadow-sm">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-semibold text-lg text-red-700">
            {zone.name}
          </h3>
          <p className="text-sm text-red-600">
            Estado crítico: {zone.status}
          </p>
        </div>

        <span className="text-sm font-semibold text-red-700">
          {zone.minutesInStatus} min
        </span>
      </div>
    </div>
  );
}
