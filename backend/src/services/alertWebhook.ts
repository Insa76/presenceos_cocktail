import fetch from "node-fetch";

export async function sendToWebhook(
  url: string,
  alert: any
) {
  await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      source: "presenceos",
      alert,
    }),
  });
}
