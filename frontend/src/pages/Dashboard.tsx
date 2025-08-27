import AnomaliesTable from "../components/AnomaliesTable";
import SummaryPanel from "../components/SummaryPanel";


export default function Dashboard() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Posts Dashboard</h1>
      <SummaryPanel />
      <hr />
      <AnomaliesTable />
    </div>
  );
}
