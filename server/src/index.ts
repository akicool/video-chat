import crypto from "node:crypto";
import fastify from "fastify";
import { WebSocketServer, WebSocket } from "ws";

const server = fastify();
const wss = new WebSocketServer({ port: 9001 });

console.log("WebSocket сервер запущен на порту 9001");

const rooms: Record<string, Set<WebSocket>> = {};

wss.on("connection", (ws: WebSocket) => {
  const clientId = crypto.randomUUID();
  console.log(`Клиент подключился: ${clientId}`);

  ws.send(
    JSON.stringify({
      type: "rooms-list",
      payload: {
        rooms: Object.keys(rooms),
      },
    })
  );

  ws.on("message", (message: Buffer) => {
    console.log(`Сообщение от клиента ${clientId}: ${message.toString()}`);
    try {
      const { type, room, payload } = JSON.parse(message.toString());
      console.log("message:", type, room, payload);

      switch (type) {
        case "join":
          if (!rooms[room]) rooms[room] = new Set();
          rooms[room].add(ws);

          const allClients = Array.from(wss.clients);
          console.log("allClients:", allClients.length);

          const roomList = JSON.stringify({
            type: "rooms-list",
            payload: {
              rooms: Object.keys(rooms),
            },
          });

          allClients.forEach((client) => {
            if (client.readyState === WebSocket.OPEN) {
              client.send(roomList);
            }
          });

          const count = rooms[room].size;
          rooms[room].forEach((client) => {
            if (client.readyState === WebSocket.OPEN) {
              client.send(
                JSON.stringify({
                  type: "joined-users-count",
                  payload: {
                    count,
                    self: client === ws,
                  },
                })
              );
            }
          });
          break;

        case "leave":
          rooms[room]?.delete(ws);
          break;

        case "signal":
          rooms[room]?.forEach((client) => {
            if (client !== ws && client.readyState === WebSocket.OPEN) {
              client.send(JSON.stringify({ type: "signal", payload }));
            }
          });
          break;
      }
    } catch (err) {
      console.error(`Ошибка при обработке сообщения клиента ${clientId}:`, err);
    }
  });

  ws.on("close", () => {
    console.log(`Клиент отключился: ${clientId}`);
    for (const clients of Object.values(rooms)) {
      clients.delete(ws);
    }
  });

  ws.on("error", (error) => {
    console.error(`Ошибка WebSocket клиента ${clientId}:`, error);
  });
});

server.get("/ping", async (request, reply) => {
  return "pong\n";
});

server.listen({ port: 9000 }, (err, address) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  console.log(`HTTP сервер запущен на ${address}`);
});
