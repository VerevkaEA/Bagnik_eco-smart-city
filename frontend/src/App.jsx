import { useState } from "react";

function App() {
  const [movement, setMovement] = useState({
    direction: "stop",
    speed: 100,
  });
  const [robotMode, setRobotMode] = useState("leaves");
  const [telemetry, setTelemetry] = useState({
    battery: 100,
    satellites: 0,
    connected: false,
    lat: 53.9022,
    lng: 27.5619,
  });

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-6 flex flex-col items-center">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-extrabold text-emerald-400 mb-2">
          Эко-робот "Bagnik"
        </h1>
        <p className="text-slate-400">
          Контроль очистки водоемов Минска | 100 идей для Беларуси
        </p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
        <div className="bg-slate-800 p-6 rounded-2xl shadow-xl flex flex-col items-center justify-center">
          <h2 className="text-xl font-bold text-slate-200 mb-4">
            Ручное управление
          </h2>
          <div className="grid grid-cols-3 gap-2 w-48 h-48">
            <div></div>
            <button
              className={`font-bold rounded-xl flex items-center justify-center transition-colors ${movement.direction === "forward" ? "bg-emerald-600 text-white" : "bg-slate-700 hover:bg-slate-600 text-white"}`}
              onClick={() => setMovement({ ...movement, direction: "forward" })}
            >
              ▲
            </button>
            <div></div>
            <button
              className={`font-bold rounded-xl flex items-center justify-center transition-colors
              ${
                movement.direction === "left"
                  ? "bg-emerald-600 text-white"
                  : "bg-slate-700 hover:bg-slate-600 text-white"
              }`}
              onClick={() => setMovement({ ...movement, direction: "left" })}
            >
              ◄
            </button>
            <button
              className={`bg-red-600 hover:bg-red-500 text-white text-xs font-extrabold rounded-xl flex items-center justify-center transition-colors`}
              onClick={() => setMovement({ ...movement, direction: "stop" })}
            >
              Stop
            </button>
            <button
              className={`font-bold rounded-xl flex items-center justify-center transition-colors ${
                movement.direction === "right"
                  ? "bg-emerald-600 text-white"
                  : "bg-slate-700 hover:bg-slate-600 text-white"
              }`}
              onClick={() => setMovement({ ...movement, direction: "right" })}
            >
              ►
            </button>
            <div></div>
            <button
              className={`font-bold rounded-xl flex items-center justify-center transition-colors ${
                movement.direction === "backward"
                  ? "bg-emerald-600 text-white"
                  : "bg-slate-700 hover:bg-slate-600 text-white"
              }`}
              onClick={() =>
                setMovement({ ...movement, direction: "backward" })
              }
            >
              ▼
            </button>
            <div></div>
          </div>
        </div>
      </div>
      <div className="hidden">
        {robotMode}
        {telemetry.battery}
        <button
          onClick={() => {
            setRobotMode("leaves");
            setTelemetry(telemetry);
          }}
        ></button>
      </div>
    </div>
  );
}

export default App;
