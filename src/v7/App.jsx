import { useEffect, useState } from "react";
import Header from "./components/Header";
import Tracker from "./components/Tracker";
import TrackerReport from "./components/TrackerReport";
import CourseContent, { Footer } from "./components/CourseContent";
import "./App.css";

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

const allLessons = sections.flatMap((section) => section.lessons);
const STORAGE_KEY = "v7-completed-lessons";

export default function App() {
  const [done, setDone] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });
  const [openId, setOpenId] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(done));
    } catch {
      // Saving is optional; the page still works without it.
    }
  }, [done]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [openId]);

  const toggle = (id) =>
    setDone((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const percent = Math.round((done.length / allLessons.length) * 100);
  const index = allLessons.findIndex(([id]) => id === openId);
  const current =
    openId === null ? "Course contents"
    : openId === "welcome" ? "Welcome"
    : openId === "tracker" || openId === "tracker-report" ? "Tracker"
    : "";

  const topBar = (
    <Header current={current} completed={done.length} total={allLessons.length} onNavigate={setOpenId} />
  );

  if (openId === "tracker-report") {
    return (<div className="v7">{topBar}<TrackerReport onBack={() => setOpenId("tracker")} /><Footer /></div>);
  }

  if (openId === "tracker") {
    return (
      <div className="v7">
        {topBar}
        <Tracker onOpen={setOpenId} />
        <Footer />
      </div>
    );
  }

  if (index !== -1) {
    return (
      <div className="v7">
        {topBar}
        <CourseContent
          section={sections.find((s) => s.lessons.some(([id]) => id === openId))}
          lessonId={openId}
          prev={allLessons[index - 1]}
          next={allLessons[index + 1]}
          isDone={done.includes(openId)}
          onToggle={toggle}
          onOpen={setOpenId}
        />
        <Footer />
      </div>
    );
  }

  return (
    <div className="v7">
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
            <div className="v7-bar">
              <div style={{ width: `${percent}%` }} />
            </div>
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
                  <button className="v7-open" onClick={() => setOpenId(id)}>
                    Open
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4 12h16M13 5l7 7-7 7" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <Footer />
    </div>
  );
}

