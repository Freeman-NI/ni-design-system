// CommandBar — the input/composer role: run a measurement command against the
// selected device. Real controlled input + working submit that appends to the
// run log. NI Green focus ring, primary + CTA buttons. window.CommandBar.
function CommandBar({ onRun }) {
  const [value, setValue] = React.useState("acquire ch00 --rate 1MS --window 512");
  const submit = (e) => {
    e.preventDefault();
    const v = value.trim();
    if (!v) return;
    onRun && onRun(v);
  };
  return (
    <form className="ni-cmd" onSubmit={submit}>
      <span className="ni-cmd__prompt ni-mono">NI&nbsp;›</span>
      <input
        className="ni-cmd__input"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Enter a measurement command…"
        aria-label="Measurement command"
      />
      <button type="button" className="ni-btn ni-btn--secondary ni-cmd__btn">Clear</button>
      <button type="submit" className="ni-btn ni-btn--primary ni-cmd__btn">Run</button>
    </form>
  );
}
window.CommandBar = CommandBar;
