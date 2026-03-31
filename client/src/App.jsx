import { useState, useEffect } from "react";
import io from "socket.io-client";

const socket = io("http://localhost:5000");

function App() {
  const [room, setRoom] = useState("");
  const [code, setCode] = useState("");

  const joinRoom = () => {
    socket.emit("join_room", room);
  };

  const sendCode = (value) => {
    setCode(value);
    socket.emit("send_code", { room: room, code: value });
  };

  useEffect(() => {
    socket.on("receive_code", (newCode) => {
      setCode(newCode);
    });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>🔥 Code Golf Arena</h1>

      <input
        placeholder="Room ID"
        value={room}
        onChange={(e) => setRoom(e.target.value)}
      />

      <button onClick={joinRoom}>Join Room</button>

      <br /><br />

      <textarea
        value={code}
        onChange={(e) => sendCode(e.target.value)}
        rows={10}
        cols={50}
      />
    </div>
  );
}

export default App;