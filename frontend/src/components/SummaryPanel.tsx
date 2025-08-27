import { useEffect, useState } from "react";
import { getSummary } from "../api";
import type { Summary } from "../models";

export default function SummaryPanel() {
  const [summary, setSummary] = useState<Summary | null>(null);

  useEffect(() => {
    getSummary().then((res) => setSummary(res.data));
  }, []);

  if (!summary) return <p>Loading...</p>;

  return (
    <div>
      <h2>Summary</h2>
      <h3>Top 3 Users by Unique Words</h3>
      <ul>
        {summary.top_users_by_unique_words.map(([uid, count]) => (
          <li key={uid}>
            User {uid}: {count} unique words
          </li>
        ))}
      </ul>

      <h3>Most Common Words</h3>
      <ul>
        {summary.most_common_words.map(([word, count]) => (
          <li key={word}>
            <b>{word}</b> - ({count})
          </li>
        ))}
      </ul>
    </div>
  );
}
