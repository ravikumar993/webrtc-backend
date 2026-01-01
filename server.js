const WebSocket = require("ws");

const wss = new WebSocket.Server({ port: process.env.PORT || 3000 });
const rooms = {};

wss.on("connection", ws => {
  ws.on("message", msg => {
    const data = JSON.parse(msg);
    const { room } = data;

    rooms[room] = rooms[room] || [];
    if (!rooms[room].includes(ws)) {
      rooms[room].push(ws);
    }

    rooms[room].forEach(client => {
      if (client !== ws && client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify(data));
      }
    });
  });

  ws.on("close", () => {
    for (const r in rooms) {
      rooms[r] = rooms[r].filter(c => c !== ws);
    }
  });
});
