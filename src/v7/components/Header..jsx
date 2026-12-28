export default function Header({ current, completed, total, onNavigate }) {
  const links = [
    ["Welcome", "welcome"],
    ["Course contents", null],
    ["Tracker", "tracker"],
  ];

  return (
    <div className="v7-top">
      <div className="v7-wrap">
        <div className="v7-brand">
          <strong>Fat Around the Middle</strong>
          <span>Dr Marilyn Glenville PhD</span>
        </div>
        <nav>
          {links.map(([name, id]) => (
            <button
              key={name}
              aria-current={current === name ? "page" : undefined}
              onClick={() => onNavigate(id)}
            >
              {name}
            </button>
          ))}
          <span className="v7-count">
            {completed} of {total} lessons complete
          </span>
        </nav>
      </div>
    </div>
  );
}
