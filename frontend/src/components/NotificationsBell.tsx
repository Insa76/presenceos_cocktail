import { useEffect, useState } from "react";

type Notification = {
  id: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
};

export default function NotificationsBell({
  venueId,
}: {
  venueId: string;
}) {
  const [items, setItems] = useState<Notification[]>([]);
  const [open, setOpen] = useState(false);

  const fetchNotifications = () => {
    fetch(
      `http://localhost:3000/manager/${venueId}/notifications`
    )
      .then((res) => res.json())
      .then((data) => setItems(data.notifications));
  };

  useEffect(() => {
    fetchNotifications();
    const i = setInterval(fetchNotifications, 15000);
    return () => clearInterval(i);
  }, [venueId]);

  const unread = items.filter(
    (n) => !n.isRead
  ).length;

  const markRead = async (id: string) => {
    await fetch(
      `http://localhost:3000/manager/notifications/${id}/read`,
      { method: "POST" }
    );
    fetchNotifications();
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="relative"
      >
        🔔
        {unread > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full px-1">
            {unread}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 bg-white shadow rounded z-50">
          {items.length === 0 ? (
            <div className="p-4 text-gray-500">
              Sin notificaciones
            </div>
          ) : (
            items.map((n) => (
              <div
                key={n.id}
                className={`p-3 border-b cursor-pointer ${
                  n.isRead
                    ? "bg-white"
                    : "bg-gray-100"
                }`}
                onClick={() =>
                  markRead(n.id)
                }
              >
                <div className="font-medium">
                  {n.title}
                </div>
                <div className="text-sm text-gray-600">
                  {n.message}
                </div>
                <div className="text-xs text-gray-400">
                  {new Date(
                    n.createdAt
                  ).toLocaleString()}
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
