import { useState, useRef, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

function App() {
  const [movement, setMovement] = useState({
    direction: "stop",
    speed: 100,
  });
  const [robotMode, setRobotMode] = useState("leaves");
  const [bladeActive, setBladeActive] = useState(false);
  const [telemetry, setTelemetry] = useState({
    battery: 100,
    connected: false,
   lat: 53.949715,
    lng:  27.632924,
  });

  const socketRef = useRef(null);

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8080");
    socketRef.current = ws;

    ws.onopen = () => {
      setTelemetry((prev) => 
        ({ ...prev, connected: true })
      );
    };

    ws.onclose = () => {
      setTelemetry((prev) => 
        ({ ...prev, connected: false })
      );
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.lat && data.lng) {
        setTelemetry((prev) => 
          ({
            ...prev,
            lat: data.lat,
            lng: data.lng,
            battery: data.battery || prev.battery,
          })
        );
      }
    };

    return () => {
      if (ws.readyState === 1) { ws.close(); }
    };
  }, []);

  useEffect(()=>{
if (socketRef.current && socketRef.current.readyState===1){
  const payload=JSON.stringify({direction:movement.direction, mode:robotMode, blade:bladeActive})
  socketRef.current.send(payload)
}
  },[movement, robotMode, bladeActive])

  const robotIcon = L.divIcon({
    className: "custom-robot-marker",
    html: `
    <div class="relative flex items-center justify-center w-4 h-4">
      <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
      <span class="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border-2 border-white shadow"></span>
    </div>
  `,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
  });

  return (
    <>
      <div className="landscape:hidden fixed inset-0 bg-slate-950 z-50 flex flex-col items-center justify-center p-6 text-center">
        <div className="text-4xl mb-4 animate-bounce">🔄📱</div>
        <h3 className="text-lg font-bold text-emerald-400 mb-2">
          Горизонтальный режим
        </h3>
        <p className="text-sm text-slate-400 max-w-xs">
          Пожалуйста, поверните ваше устройство горизонтально для доступа к
          панели управления "Bagnik".
        </p>
      </div>
      <div className="min-h-screen bg-slate-900 text-slate-100 p-6 flex flex-col items-center">
        <header className="mb-3 text-center ">
          <h1 className="text-xl font-extrabold text-emerald-400">
            Эко-робот "Bagnik"
          </h1>
          <p className="text-slate-400">
            Контроль очистки водоемов Минска | 100 идей для Беларуси
          </p>
        </header>
        <div className="flex flex-col landscape:flex-row gap-6 w-full max-w-7xl justify-between items-stretch">
          <div className="bg-slate-800 p-3 rounded-2xl shadow-xl flex flex-col items-center justify-between landscape:w-48 min-h-[320px]">
            <h2 className="text-base font-bold text-slate-200 mb-2">
              Ручное управление
            </h2>
            <div className="grid grid-cols-3 gap-2 w-32 h-32">
              <div></div>
              <button
                className={`font-bold rounded-xl flex items-center justify-center transition-colors ${movement.direction === "forward" ? "bg-emerald-600 text-white" : "bg-slate-700 hover:bg-slate-600 text-white"}`}
                onClick={() =>
                  setMovement({ ...movement, direction: "forward" })
                }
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
          <div className="flex-1 bg-slate-800 p-2 rounded-2xl shadow-xl flex flex-col items-center justify-center min-h-[320px]">
            <MapContainer
             center={[53.949715, 27.632924]}
              attributionControl={false}
              zoom={15}
              className="w-full h-full min-h-[300px] rounded-xl z-10"
            >
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <Marker
                position={[telemetry.lat, telemetry.lng]}
                icon={robotIcon}
              >
                <Popup>Эко-робот Bagnik (В работе)</Popup>
              </Marker>
            </MapContainer>
          </div>
          <div className="flex flex-col gap-2.5 w-full landscape:w-52">
            <div className="bg-slate-800 p-3 rounded-2xl shadow-xl flex flex-col">
              <h2 className="text-sm font-bold text-slate-200 mb-3">
                Управление механизмами
              </h2>
              <div className="grid grid-cols-1 gap-2 mb-3">
                <button
                  disabled={bladeActive}
                  className={`py-2 px-2 rounded-xl font-bold text-[11px] leading-tight transition-colors ${robotMode === "leaves" ? "bg-blue-600 text-white shadow-lg" : bladeActive ? "bg-slate-800 text-slate-600 border border-slate-700 cursor-not-allowed" : "bg-slate-700 text-slate-300 hover:bg-slate-600"}
"}`}
                  onClick={() => {
                    setRobotMode("leaves");
                  }}
                >
                  Сбор листьев
                </button>
                <button
                  className={`py-2 px-2 rounded-xl font-bold text-[11px] leading-tight transition-colors ${robotMode === "cutting" ? "bg-amber-600 text-white shadow-lg" : "bg-slate-700 text-slate-300 hover:bg-slate-600"}`}
                  onClick={() => setRobotMode("cutting")}
                >
                  Косьба водорослей
                </button>
              </div>
              <button
                disabled={robotMode === "leaves"}
                className={`w-full py-2.5 rounded-xl font-extrabold text-xs text-center transition-all ${robotMode === "leaves" ? "bg-slate-800 text-slate-600 border border-slate-700 cursor-not-allowed" : bladeActive ? "bg-red-600 text-white animate-pulse shadow-lg" : "bg-slate-700 text-slate-200 hover:bg-slate-600"}`}
                onClick={() => setBladeActive(!bladeActive)}
              >
                {bladeActive === true
                  ? "Остановить лезвие"
                  : "Запустить лезвие"}
              </button>
            </div>
            {/*  <div className="bg-slate-800 p-4 rounded-2xl shadow-xl">
              <h2 className="text-base font-bold text-slate-200 mb-3">
                Телеметрия робота
              </h2>
              <div className="flex justify-between items-center mb-2 pb-2 border-b border-slate-700/50">
                <span className="text-slate-400 font-medium text-xs">
                  Подключение:
                </span>
                <span
                  className={`text-xs px-2.5 py-1 rounded-full font-semibold ${telemetry.connected === true ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"}`}
                >
                  {telemetry.connected === true ? "В сети" : "Отключен"}
                </span>
              </div>
              {/* 
           <div className="flex justify-between items-center mb-2 pb-2 border-b border=slate-700/50">
              <span className="text-slate-400 font-medium">
                🌍 Спутники GPS:
              </span>
              <span className="text-sm font-bold text-slate-200">
                {telemetry.satellites} шт.
              </span>
            </div> 
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 font-medium text-xs">
                    Заряд батареи:
                  </span>
                  <span className="text-xs font-bold text-emerald-400">
                    {telemetry.battery}%
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                    style={{ width: `${telemetry?.battery ?? 0}%` }}
                  ></div>
                </div>
              </div>
              <div>
                <button
                  className="w-full mt-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-lg text-xs font-semibold transition-colors"
                  onClick={() =>
                    setTelemetry({
                      ...telemetry,
                      connected: !telemetry.connected,
                      battery: 75,
                    })
                  }
                >
                  Тест телеметрии
                </button>
              </div>
            </div>*/}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
