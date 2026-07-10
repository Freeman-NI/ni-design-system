// LogEntry — the message/comment role: a single run-log line with a
// success/danger/info status and Space Mono timestamp. window.LogEntry.
function LogEntry({ entry }) {
  const cls =
    entry.level === "pass" ? "ni-log--pass" :
    entry.level === "fail" ? "ni-log--fail" : "ni-log--info";
  const mark = entry.level === "pass" ? "✓" : entry.level === "fail" ? "✕" : "•";
  return (
    <div className={"ni-log " + cls}>
      <span className="ni-log__mark" aria-hidden="true">{mark}</span>
      <span className="ni-log__msg">{entry.text}</span>
      <time className="ni-mono ni-log__time">{entry.time}</time>
    </div>
  );
}
window.LogEntry = LogEntry;
