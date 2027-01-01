import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import { fetchCheckins, weekly, userId } from "./checkins";

const sliders = [
  ["energy", "Energy", "drained", "bright"],
  ["sleep", "Sleep", "broken", "solid"],
  ["cravings", "Cravings", "constant", "settled"],
  ["mood", "Mood", "flat", "steady"],
];

function Chart({ title, data, labels }) {
  const w = 240, h = 140, l = 22, r = 8, t = 10, b = 24;
  const x = (i) => data.length < 2 ? (l + w - r) / 2 : l + (i * (w - l - r)) / (data.length - 1);
  const y = (v) => t + ((10 - v) * (h - t - b)) / 9;
  const desc = data.map((v, i) => `Week ${labels[i]}: ${v} out of 10.`).join(" ");
  return (
    <div className="v7-chart">
      <h3>{title}</h3>
      <svg viewBox={`0 0 ${w} ${h}`} role="img"
        aria-label={`${title}: weekly trend. ${desc}`}>
        {[10, 5, 1].map((v) => (
          <g key={v}>
            <line x1={l} x2={w - r} y1={y(v)} y2={y(v)} stroke="#e6d9e2" strokeWidth="1" />
            <text x={l - 5} y={y(v) + 3} fontSize="10" textAnchor="end" fill="#8a7c88">{v}</text>
          </g>
        ))}
        {data.map((_, i) => (
          <text key={i} x={x(i)} y={h - 6} fontSize="10" textAnchor="middle" fill="#8a7c88">W{labels[i]}</text>
        ))}
        <polyline fill="none" stroke="#d92d8f" strokeWidth="2" strokeLinejoin="round"
          points={data.map((v, i) => `${x(i)},${y(v)}`).join(" ")} />
        {data.map((v, i) => (
          <circle key={i} cx={x(i)} cy={y(v)} r="3" fill="#d92d8f" />
        ))}
      </svg>
    </div>
  );
}

export default function Tracker({ onOpen }) {
  const [vals, setVals] = useState({ energy: 5, sleep: 5, cravings: 5, mood: 5 });
  const [submitted, setSubmitted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [body, setBody] = useState({ waist: "", weight: "" });

  const [rows, setRows] = useState(null);
  useEffect(() => { fetchCheckins().then(setRows); }, []);
  const weeks = rows ? weekly(rows).slice(-6) : [];
  const energy = weeks.map((w) => w.energy);
  const gain = Math.round((energy[energy.length - 1] - energy[0]) * 10) / 10;
  let headline;
  if (rows === null) headline = "Loading your check-ins…";
  else if (weeks.length === 0) headline = "No check-ins yet.";
  else if (weeks.length === 1) headline = `You have made ${weeks[0].count} check-in${weeks[0].count === 1 ? "" : "s"} this week.`;
  else headline = `Your energy is ${gain > 0 ? "up" : gain < 0 ? "down" : "steady"}${gain ? ` ${Math.abs(gain)} points` : ""} since week ${weeks[0].week}.`;

  async function submit(e) {
    e.preventDefault();
    setError("");
    const id = userId();
    if (!id) { setError("Please log in again to save your check-in."); return; }
    setBusy(true);
    const { data, error: err } = await supabase.rpc("save_checkin_v7", {
      p_id: id, p_energy: vals.energy, p_sleep: vals.sleep, p_cravings: vals.cravings, p_mood: vals.mood,
      p_waist: body.waist === "" ? null : Number(body.waist),
      p_weight: body.weight === "" ? null : Number(body.weight),
    });
    setBusy(false);
    if (err || !data) setError(err?.message || "We could not save your check-in. Please try again.");
    else { setSubmitted(true); fetchCheckins().then(setRows); }
  }

  return (
    <main>
      <header className="v7-band v7-tr-hero">
        <div className="v7-wrap">
          <div className="v7-eyebrow">A moment for you</div>
          <h1>Your tracker</h1>
          <p className="v7-tr-lead">
            Notice how you feel, not just how you measure. Take a minute to check in with yourself.
          </p>
          <button className="v7-tr-btn" type="button"
            onClick={() => onOpen("tracker-report")}>
            View tracker report
          </button>
        </div>
      </header>

      <section className="v7-section">
        <form className="v7-wrap v7-tr-form" aria-label="Weekly check-in" onSubmit={submit} onChange={() => setSubmitted(false)}>
          <div>
            <h2>How are you feeling?</h2>
            <div className="v7-tr-sliders">
              {sliders.map(([key, label, lo, hi]) => (
                <div className="v7-tr-slider" key={key}>
                  <div className="v7-tr-slider-top">
                    <label htmlFor={`v7-${key}`}>{label}</label>
                    <span aria-live="polite"><b>{vals[key]}</b> / 10</span>
                  </div>
                  <input id={`v7-${key}`} type="range" min="1" max="10" step="1" value={vals[key]}
                    onChange={(e) => setVals({ ...vals, [key]: Number(e.target.value) })} />
                  <div className="v7-tr-ends"><span>1 · {lo}</span><span>10 · {hi}</span></div>
                </div>
              ))}
            </div>
          </div>

          <div className="v7-tr-side">
            <div className="v7-tr-side-head"><h2>Your measurements</h2><span /></div>
            <label htmlFor="v7-waist" className="v7-tr-label">Waist (cm) <em>— optional</em></label>
            <input id="v7-waist" type="number" step="0.1" min="0" inputMode="decimal" className="v7-tr-input" value={body.waist} onChange={(e) => setBody({ ...body, waist: e.target.value })} />
            <p className="v7-tr-help">Waist matters more than weight. A tape measure can show changes the scales miss.</p>
            <label htmlFor="v7-weight" className="v7-tr-label">Weight (kg) <em>— optional</em></label>
            <input id="v7-weight" type="number" step="0.1" min="0" inputMode="decimal" className="v7-tr-input" value={body.weight} onChange={(e) => setBody({ ...body, weight: e.target.value })} />
            <div className="v7-notice">
              <p>You can check in as often as you like. Every check-in is saved to your account, and the charts below show your weekly average.</p>
            </div>
            <button type="submit" className="v7-tr-btn v7-tr-submit" disabled={busy}>{busy ? "Saving…" : "Submit check-in"}</button>
            {error && <p className="v7-tr-thanks" role="alert">{error}</p>}
            {submitted && (
              <p className="v7-tr-thanks" role="status">Thanks, your check-in has been saved.</p>
            )}
          </div>
        </form>
      </section>

      <section className="v7-tr-sample" id="v7-sample">
        <div className="v7-wrap">
          <div className="v7-eyebrow">Your weekly check-ins</div>
          <h2>{headline}</h2>
          <p className="v7-tr-lead">
            {weeks.length ? "Each point is the average of all your check-ins in that week." : "Submit your first check-in above and your charts will appear here."}
          </p>
          {weeks.length > 0 && <div className="v7-tr-charts">
            {["Energy", "Sleep", "Cravings", "Mood"].map((title) => (
              <Chart key={title} title={title} data={weeks.map((w) => w[title.toLowerCase()])}
                labels={weeks.map((w) => w.week)} />
            ))}
          </div>}
        </div>
      </section>
    </main>
  );
}









