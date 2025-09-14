import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";

export const RoomsList = () => {
  const [availableRooms, setAvailableRooms] = useState<string[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const socket = new WebSocket("ws://localhost:9001");
    socket.onmessage = (event) => {
      const { type, payload } = JSON.parse(event.data);
      if (type === "rooms-list") {
        setAvailableRooms(payload.rooms);
      }
    };
    return () => {
      socket.close();
    };
  }, []);

  const createRoom = () => {
    const id = uuidv4();
    navigate(`/room/${id}`);
  };

  return (
    <div>
      <h1>Доступные комнаты</h1>
      <button onClick={createRoom}>Создать новую комнату</button>
      <ul>
        {availableRooms.map((room) => (
          <li key={room}>
            <button onClick={() => navigate(`/room/${room}`)}>
              Подключиться к {room}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};
