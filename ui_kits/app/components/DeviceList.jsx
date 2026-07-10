// DeviceList — the list/rail component: connected NI hardware with live status.
// Mirrors NI product families in the source assets (PXI, CompactDAQ, mioDAQ,
// FieldDAQ). Space Mono meta, NI Green "connected" status. window.DeviceList.
function DeviceList({ devices, selectedId, onSelect }) {
  return (
    <div className="ni-rail">
      <div className="ni-rail__head">
        <span className="ni-mono">Connected devices</span>
        <span className="ni-badge">{devices.filter((d) => d.online).length} online</span>
      </div>
      <ul className="ni-rail__list">
        {devices.map((d) => (
          <li
            key={d.id}
            className={"ni-device" + (selectedId === d.id ? " is-selected" : "")}
            onClick={() => onSelect && onSelect(d.id)}
          >
            <span className={"ni-dot " + (d.online ? "ni-dot--on" : "ni-dot--off")} />
            <div className="ni-device__body">
              <div className="ni-device__name">{d.name}</div>
              <div className="ni-mono ni-device__meta">{d.model} · {d.channels} CH</div>
            </div>
            <span className="ni-mono ni-device__rate">{d.rate}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
window.DeviceList = DeviceList;
