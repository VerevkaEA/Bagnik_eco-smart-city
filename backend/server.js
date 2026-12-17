import { WebSocketServer } from "ws";

const wss = new WebSocketServer({ host: "0.0.0.0", port: 8080 });
console.log("Server Bagnik is running on port 8080");

wss.on("connection", (ws) => {
  console.log("New device Was connected");

  ws.on("message", (data) => {
    const message = data.toString();
    console.log("Command received: ", message);

    wss.clients.forEach((client) => {
      if (client !== ws && client.readyState === 1) {
        client.send(message);
      }
    });
  });
  ws.on("close",()=>{
    console.log("Device disconnected")
  })
});
