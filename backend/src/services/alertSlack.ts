import fetch from "node-fetch";

export async function sendToSlack(
  webhookUrl: string,
  alert: any
) {
  const color =
    alert.level === "CRITICAL"
      ? "#f44336"
      : alert.level === "WARNING"
      ? "#ff9800"
      : "#2196f3";

  const payload = {
    attachments: [
      {
        color,
        title: `🚨 ${alert.title}`,
        text: alert.description,
        fields: alert.context
          ? Object.entries(alert.context).map(
              ([key, value]) => ({
                title: key,
                value: String(value),
                short: true,
              })
            )
          : [],
        footer: "PresenceOS",
        ts: Math.floor(
          new Date(alert.createdAt).getTime() / 1000
        ),
      },
    ],
  };

  await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}
