export async function fetchAlertRules(
  venueId: string
) {
  const res = await fetch(
    `/venues/${venueId}/alert-rules`
  );
  return res.json();
}

export async function updateAlertRule(
  id: string,
  data: any
) {
  await fetch(`/alert-rules/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}
