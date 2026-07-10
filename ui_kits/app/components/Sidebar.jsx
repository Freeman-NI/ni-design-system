// Sidebar — primary product navigation for the NI Measurement Workspace.
// Off-White/White rail, NI logo lockup, NI Green active indicator, Founders
// Grotesk labels. Exposed as window.Sidebar for the browser entry.
function Sidebar({ active, onSelect }) {
  const items = [
    { id: "devices", label: "Devices", glyph: "▣" },
    { id: "measure", label: "Measure", glyph: "◈" },
    { id: "analyze", label: "Analyze", glyph: "∿" },
    { id: "sequences", label: "Sequences", glyph: "≡" },
    { id: "reports", label: "Reports", glyph: "▤" },
  ];
  return (
    <aside className="ni-sidebar">
      <div className="ni-brand">
        <img src="../../build/icon.png" alt="NI" width="34" height="26" />
        <div className="ni-brand__text">
          <strong>NI Workspace</strong>
          <span className="ni-mono">TEST &amp; MEASUREMENT</span>
        </div>
      </div>
      <nav className="ni-nav">
        {items.map((it) => (
          <button
            key={it.id}
            className={"ni-nav__item" + (active === it.id ? " is-active" : "")}
            onClick={() => onSelect && onSelect(it.id)}
          >
            <span className="ni-nav__glyph" aria-hidden="true">{it.glyph}</span>
            {it.label}
          </button>
        ))}
      </nav>
      <div className="ni-sidebar__foot">
        <span className="ni-mono">Engineer Ambitiously™</span>
      </div>
    </aside>
  );
}
window.Sidebar = Sidebar;
