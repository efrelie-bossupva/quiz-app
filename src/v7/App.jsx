import { useEffect, useState } from "react";
import Header from "./components/Header";

// Each lesson: [id, label, title, optional note]
const sections = [
  {
    eyebrow: "Start here",
    heading: "Before week one",
    intro: "Five short pieces before you begin, including everything you need to start eating differently tonight.",
    lessons: [
      ["welcome", "Start here · Video, 2 minutes", "Welcome"],
      ["not-weight-loss", "Start here · Video, 4 minutes", "This is not a weight loss course"],
      ["measure-yourself", "Start here · Video", "Measure yourself"],
      ["twelve-weeks", "Start here · Video, 2 minutes", "How the next twelve weeks work"],
      ["eating-plan", "Start here · To print and keep", "Your eating plan, shopping list and recipes",
        "Everything you need to put food on a plate tonight. Print them or keep them on your phone."],
      ["wake-at-3am", "Bonus · Bonus tip", "If you wake at 3am, do this tonight"],
    ],
  },
  {
    eyebrow: "Month one",
    heading: "Start eating differently, and feel it this week",
    intro: "The one change that matters most — eating every three hours — lands in week one. Then why the fat goes on your middle, where sugar is hiding, and why this fat is different.",
    notice: "Energy, cravings and mood change within days. Your first measurement comes at the end of week four.",
    lessons: [
      ["month-one", "Intro · Video, 2 minutes", "Month one introduction"],
      ["every-three-hours", "Week 1 · Video", "Eat every three hours"],
      ["on-the-middle", "Week 2 · Video", "Why it goes on the middle"],
      ["sugar", "Week 3 · Video", "Sugar, and where it hides"],
      ["fat-is-different", "Week 4 · Video", "Why this fat is different"],
      ["supplements", "Week 4 · Video", "Supplements, and the quiz"],
      ["first-measurement", "Week 4 · Measurement", "First measurement"],
    ],
  },
  {
    eyebrow: "Month two",
    heading: "Build the eating plan",
    intro: "Protein, fats, what to drink, why fasting doesn't work for women, and how to live with it all in the real world.",
    notice: "Fewer cravings still, better skin and joints from the omega 3s and, if you have been fasting, a noticeable lift within two weeks of stopping.",
    lessons: [
      ["month-two", "Intro · Video, 2 minutes", "Month two introduction"],
      ["protein", "Week 5 · Video", "Protein at every meal"],
      ["fats", "Week 6 · Video", "The fats you cannot live without"],
      ["fasting", "Week 7 · Video", "Why fasting doesn't work for women"],
      ["drinks", "Week 8 · Video", "What to drink, and eating in the real world"],
      ["check-in", "Week 8 · Measurement", "Measurement check-in"],
    ],
  },
  {
    eyebrow: "Month three",
    heading: "Stress, muscle, and keeping it",
    intro: "Cortisol, why exercise alone isn't enough, sleep, and how to keep your waist.",
    notice: "Calmer evenings, better sleep, and clothes that fit differently.",
    lessons: [
      ["month-three", "Intro · Video, 2 minutes", "Month three introduction"],
      ["stress", "Week 9 · Video", "Stress, cortisol and “tired but wired”"],
      ["exercise", "Week 10 · Video", "Why exercise alone isn't enough"],
      ["sleep", "Week 11 · Video", "Sleep and your evening"],
      ["keeping-waist", "Week 12 · Video, 3 minutes", "Keeping your waist"],
      ["final-measurement", "Week 12 · Measurement", "Final measurement"],
    ],
  },
];

const allLessons = sections.flatMap((s) => s.lessons);
const STORAGE_KEY = "v7-completed-lessons";

const css = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Poppins:wght@500;600;700&display=swap');
.v7 { --plum:#641256; --pink:#d92d8a; --line:#e8d3df; --muted:#6b5866; --ink:#2b0f2a;
  background:#faf8f9; color:var(--ink); min-height:100vh; font-family:Inter,sans-serif; text-align:left; }
.v7 * { box-sizing:border-box; }
.v7 h1, .v7 h2 { font-family:Poppins,sans-serif; color:var(--plum); font-weight:600; line-height:1.2; }
.v7 h1 { font-size:clamp(34px,5vw,48px); margin:12px 0 20px; }
.v7 h2 { font-size:29px; margin:10px 0 14px; }
.v7 p { color:var(--muted); line-height:1.7; margin:0; }
.v7-wrap { max-width:950px; margin:0 auto; padding:0 16px; }
.v7-band { border-bottom:1px solid var(--line); padding:44px 0 40px; }
.v7-section { padding:64px 0; }
.v7-grid { display:grid; grid-template-columns:270px 1fr; gap:50px; align-items:start; }
.v7-eyebrow { font:500 12px Poppins,sans-serif; letter-spacing:2px; text-transform:uppercase; color:#b0005f; }
.v7-half { max-width:538px; }
.v7-row { display:flex; justify-content:space-between; font:500 15px Poppins,sans-serif; margin:32px 0 14px; }
.v7-bar { height:6px; background:#e5d3df; }
.v7-bar div { height:100%; background:var(--pink); transition:width .3s; }
.v7-notice { border-left:1px solid var(--pink); padding-left:16px; margin-top:24px; font-size:14px; }
.v7-notice strong { font:500 13px Poppins,sans-serif; }
.v7 ul { list-style:none; margin:0; padding:0; border-top:1px solid var(--line); }
.v7 li { display:flex; align-items:center; gap:16px; padding:16px 10px; border-bottom:1px solid var(--line); }
.v7 li:hover { background:#f9ecf3; }
.v7 button { font-family:Poppins,sans-serif; cursor:pointer; }
.v7 button:focus-visible { outline:2px solid var(--pink); outline-offset:2px; }
.v7-check { flex:0 0 32px; height:32px; padding:0; border-radius:50%; border:1px solid var(--line); background:none; color:#fff; }
.v7-check[aria-pressed="true"] { background:var(--pink); border-color:var(--pink); }
.v7-text { flex:1; }
.v7-text small { display:block; font-size:13px; color:var(--muted); }
.v7-text span { font:500 16px Poppins,sans-serif; }
.v7-text p { font-size:14px; margin-top:8px; }
.v7-open { background:none; border:0; color:var(--pink); font-weight:700; font-size:14px; }
.v7-primary { background:var(--plum); color:#fff; border:0; padding:12px 22px; margin-top:28px; }
.v7-footer { border-top:1px solid var(--line); padding:40px 0; font-size:15px; }
@media (max-width:720px) { .v7-grid { grid-template-columns:1fr; gap:24px; } .v7-section { padding:40px 0; } }
`;

export default function App() {
  const [done, setDone] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  });
  const [openId, setOpenId] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(done));
    } catch {
      // Saving is optional; the page still works without it
    }
  }, [done]);

  useEffect(() => window.scrollTo(0, 0), [openId]);

  const toggle = (id) =>
    setDone((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const percent = Math.round((done.length / allLessons.length) * 100);
  const lesson = allLessons.find(([id]) => id === openId);

  const current = openId === null ? "Course contents"
    : openId === "welcome" ? "Welcome"
    : openId === "tracker" ? "Tracker" : "";

  const topBar = (
    <Header current={current} completed={done.length} total={allLessons.length} onNavigate={setOpenId} />
  );

  if (openId === "tracker") {
    return (
      <div className="v7">
        <style>{css}</style>
        {topBar}
        <div className="v7-wrap v7-section">
          <h1>Tracker</h1>
          <p>Add your tracker content here.</p>
        </div>
      </div>
    );
  }

  if (lesson) {
    const [id, label, title, note] = lesson;
    return (
      <div className="v7">
        <style>{css}</style>
        {topBar}
        <div className="v7-wrap v7-section">
          <button className="v7-open" onClick={() => setOpenId(null)}>← Course contents</button>
          <h1>{title}</h1>
          <p>{label}</p>
          <p>{note || "Add this lesson's video or content here."}</p>
          <button className="v7-primary" onClick={() => toggle(id)}>
            {done.includes(id) ? "Mark as not complete" : "Mark as complete"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="v7">
      <style>{css}</style>
      {topBar}

      <header className="v7-band">
        <div className="v7-wrap">
          <div className="v7-half">
            <div className="v7-eyebrow">Fat around the middle</div>
            <h1>Course contents</h1>
            <p>Work through the lessons in order, one week at a time. Choose any lesson to open it.</p>
            <div className="v7-row">
              <span>{done.length} of {allLessons.length} lessons complete</span>
              <span>{percent}%</span>
            </div>
            <div className="v7-bar"><div style={{ width: `${percent}%` }} /></div>
          </div>
        </div>
      </header>

      {sections.map((section) => (
        <section className="v7-band v7-section" key={section.heading}>
          <div className="v7-wrap v7-grid">
            <div>
              <div className="v7-eyebrow">{section.eyebrow}</div>
              <h2>{section.heading}</h2>
              <p>{section.intro}</p>
              {section.notice && (
                <div className="v7-notice">
                  <strong>What you should notice</strong>
                  <p>{section.notice}</p>
                </div>
              )}
            </div>
            <ul>
              {section.lessons.map(([id, label, title, note]) => (
                <li key={id}>
                  <button
                    className="v7-check"
                    aria-label={`Mark ${title} complete`}
                    aria-pressed={done.includes(id)}
                    onClick={() => toggle(id)}
                  >
                    {done.includes(id) ? "✓" : ""}
                  </button>
                  <div className="v7-text">
                    <small>{label}</small>
                    <span>{title}</span>
                    {note && <p>{note}</p>}
                  </div>
                  <button className="v7-open" onClick={() => setOpenId(id)}>Open →</button>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <footer className="v7-footer">
        <div className="v7-wrap v7-grid">
          <strong>Fat Around the Middle with Dr Marilyn Glenville PhD</strong>
          <p>This course offers general information and is not a substitute for advice from your own doctor.</p>
        </div>
      </footer>
    </div>
  );
}
