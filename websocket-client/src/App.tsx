
import { useState ,useRef, useEffect } from "react";

function App() {
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<string[]>([]);
  const [onlineUsers, setOnlineUsers] = useState<string[]>([]);
  const [status, setStatus] = useState("Disconnected");
  const socketRef = useRef<WebSocket | null>(null);

  function connect() {
  const name = username.trim();

  if (!name) {
    alert("Enter a username");
    return;
  }

  if (
    socketRef.current &&
    socketRef.current.readyState === WebSocket.OPEN
  ) {
    return;
  }

  const socket = new WebSocket(
    `ws://localhost:8080?username=${encodeURIComponent(name)}`
  );

  socketRef.current = socket;

  socket.onopen = () => {
    setStatus("Connected");
  };

  socket.onmessage = (event) => {
    const data = JSON.parse(event.data);

    console.log("Received:", data);
  };

  socket.onerror = () => {
    setStatus("Connection error");
  };

  socket.onclose = () => {
    setStatus("Disconnected");
    socketRef.current = null;
  };
}

  return (
    <main>
      <h1>WebSocket Chat</h1>

      <section>
        <h2>Connection</h2>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter username"
        />
        <button  onClick={connect}>Connect</button>
        <p>Status: {status}</p>
      </section>

      <section>
        <h2>Online Users</h2>
        <ul>
          {onlineUsers.map((user) => (
            <li key={user}>{user}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Messages</h2>
        <ul>
          {messages.map((msg, index) => (
            <li key={index}>{msg}</li>
          ))}
        </ul>

        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message"
        />
        <button>Send</button>
      </section>
    </main>
  );
}

export default App;
