import { useEffect, useState } from "react";
import { fetchCheckins, weekly } from "./checkins";

const cols = ["Energy", "Sleep", "Cravings", "Mood"];

export default function TrackerReport({ onBack }) {
  const [rows, setRows] = useState(null);
  useEffect(() => { fetchCheckins().then(setRows); }, []);

  const weeks = rows ? weekly(rows) : [];

  return (
    <main className="v7-rep">
      <div className="v7-wrap">
        <h1>Week by week</h1>
        <p>
          Your scores out of 10, averaged across every check-in in the week. A higher score means closer to bright, solid, settled or steady.
        </p>
        <p className="v7-rep-note">
          {rows === null
            ? "Loading…"
            : weeks.length
              ? "Weeks are counted from your first check-in."
              : "You have no check-ins yet. Submit one on the tracker page and it will appear here."}
        </p>
        {weeks.length > 0 && (
          <table>
            <thead>
              <tr>
                <th scope="col">Week</th>
                {cols.map((c) => <th scope="col" key={c}>{c}</th>)}
              </tr>
            </thead>
            <tbody>
              {weeks.map((w) => (
                <tr key={w.week}>
                  <td>Week {w.week}</td>
                  {cols.map((c) => <td key={c}>{w[c.toLowerCase()]} / 10</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <button className="v7-rep-back" type="button" onClick={onBack}>← Back to tracker</button>
      </div>
    </main>
  );
}
