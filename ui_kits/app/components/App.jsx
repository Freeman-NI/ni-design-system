// App — the shell that composes Sidebar + DeviceList (rail) + MeasurementArea
// (workspace) + CommandBar (composer) + LogEntry (message) into one NI product
// surface. Holds device/log state and wires the composer to the run log.
// window.App is the browser entry rendered by index.html.
function App() {
  const { Sidebar, DeviceList, MeasurementArea, CommandBar } = window;

  const devices = [
    { id: "pxie", name: "PXIe-5164 Scope", model: "PXIE-5164", channels: 8, rate: "1 GS/s", online: true },
    { id: "cdaq", name: "CompactDAQ-9178", model: "CDAQ-9178", channels: 32, rate: "250 kS/s", online: true },
    { id: "mio",  name: "mioDAQ USB-C",    model: "USB-6421", channels: 10, rate: "1 MS/s", online: true },
    { id: "field", name: "FieldDAQ Strain", model: "FD-11637", channels: 8, rate: "25 kS/s", online: false },
  ];

  const [nav, setNav] = React.useState("measure");
  const [selected, setSelected] = React.useState("pxie");
  const [log, setLog] = React.useState([
    { id: 1, level: "info", text: "Session started — 4 devices discovered", time: "09:41:02" },
    { id: 2, level: "pass", text: "PXIe-5164 self-calibration complete", time: "09:41:18" },
    { id: 3, level: "fail", text: "FieldDAQ Strain offline — check connection", time: "09:41:20" },
  ]);

  const device = devices.find((d) => d.id === selected) || devices[0];

  const runCommand = (cmd) => {
    const now = new Date();
    const t = now.toTimeString().slice(0, 8);
    setLog((prev) => [
      ...prev,
      { id: prev.length + 1, level: "pass", text: `Ran: ${cmd}`, time: t },
    ]);
  };

  return (
    <div className="ni-app">
      <Sidebar active={nav} onSelect={setNav} />
      <DeviceList devices={devices} selectedId={selected} onSelect={setSelected} />
      <main className="ni-main">
        <MeasurementArea device={device} log={log} />
        <CommandBar onRun={runCommand} />
      </main>
    </div>
  );
}
window.App = App;
