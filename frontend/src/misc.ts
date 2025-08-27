import type { Anomalies, AnomalyRow } from "./models";

export const combine = (anomalies: Anomalies) => {
  const combined: AnomalyRow[] = [];
  anomalies.short_titles.forEach((post) =>
    combined.push({ ...post, reason: "Short title" })
  );

  anomalies.duplicate_titles.forEach((post) =>
    combined.push({ ...post, reason: "Duplicate title" })
  );

  anomalies.suspicious_users.forEach((user) =>
    combined.push({
      userId: user.userId,
      id: Number.NaN,
      title: "-",
      reason: "Suspicious user",
    })
  );

  return combined;
};
