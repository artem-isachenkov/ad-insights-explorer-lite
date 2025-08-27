import { useEffect, useState } from "react";
import { getAnomalies } from "../api";
import type { Anomalies } from "../models";
import { combine } from "../misc";

export default function AnomaliesTable() {
  const [anomalies, setAnomalies] = useState<Anomalies>();

  useEffect(() => {
    getAnomalies().then((res) => setAnomalies(res.data));
  }, []);

  if (!anomalies) return <p>Loading...</p>;

  return (
    <div>
      <h2>Anomalies</h2>
      <div></div>
      <table
        border={1}
        cellPadding="6"
        style={{ marginTop: "10px", width: "100%" }}
      >
        <thead>
          <tr>
            <th>User ID</th>
            <th>Post ID</th>
            <th>Title</th>
            <th>Reason</th>
          </tr>
        </thead>
        <tbody>
          {combine(anomalies).map((row, i) => (
            <tr key={i}>
              <td>{row.userId}</td>
              <td>{row.id}</td>
              <td>{row.title}</td>
              <td>{row.reason}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
