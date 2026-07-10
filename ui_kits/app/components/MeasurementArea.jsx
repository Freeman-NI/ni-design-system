// MeasurementArea — the main workspace: live acquisition view for the selected
// device. Renders a channel strip, a two-color (white + NI Green) waveform in
// the brand data-graphic style, and the run log. window.MeasurementArea.
function MeasurementArea({ device, log }) {
  const { LogEntry } = window;
  // Build a deterministic pseudo-waveform path (no invented metrics — purely
  // illustrative of the two-color data-graphic treatment).
  const pts = Array.from({ length: 60 }, (_, i) => {
    const x = (i / 59) * 720;
    const y = 90 + Math.sin(i / 3.2) * 46 * Math.cos(i / 11) ;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");

  return (
    <section className="ni-work">
      <header className="ni-work__head">
        <div>
          <span className="ni-mono ni-work__kicker">Live acquisition</span>
          <h1 className="ni-work__title">{device.name}</h1>
        </div>
        <div className="ni-work__stat">
          <span className="ni-dot ni-dot--on" />
          <span className="ni-mono">{device.model} · {device.rate}</span>
        </div>
      </header>

      <div className="ni-scope">
        <svg viewBox="0 0 720 180" preserveAspectRatio="none" className="ni-scope__svg">
          <g stroke="rgba(255,255,255,.10)" strokeWidth="1">
            {[36, 72, 108, 144].map((y) => <line key={y} x1="0" y1={y} x2="720" y2={y} />)}
          </g>
          <polyline points={pts} fill="none" stroke="var(--ni-green)" strokeWidth="2" />
        </svg>
        <div className="ni-scope__axis ni-mono">
          <span>CH00</span><span>16 BIT</span><span>{device.channels} CH</span>
        </div>
      </div>

      <div className="ni-work__log">
        <div className="ni-mono ni-work__log-head">Run log</div>
        {log.map((m) => <LogEntry key={m.id} entry={m} />)}
      </div>
    </section>
  );
}
window.MeasurementArea = MeasurementArea;
