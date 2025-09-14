import { BrowserRouter, Routes, Route } from "react-router-dom";
import { RoomsList } from "./components/RoomsList";
import { Room } from "./components/Room";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RoomsList />} />
        <Route path="/room/:roomId" element={<Room />} />
      </Routes>
    </BrowserRouter>
  );
}
