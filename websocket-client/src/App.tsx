
import { useState ,useRef, useEffect } from "react";


type ServerMessage =
  | { type: "onlineUsers"; users: string[] }
  | { type: "privateMessage"; from: string; to: string; text: string }
  | { type: "roomMessage"; room: string; from: string; text: string }
  | { type: "roomJoined"; room: string }
  | { type: "roomLeft"; room: string }
  | { type: "error"; message: string }
  | { username: string; text: string };

function App() {
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<string[]>([]);
  const [onlineUsers, setOnlineUsers] = useState<string[]>([]);
  const [status, setStatus] = useState("Disconnected");
  const [recipient, setRecipient] = useState("");
  const [room, setRoom] = useState("");
  const socketRef = useRef<WebSocket | null>(null);

  useEffect(() => {
  return () => {
    const socket = socketRef.current;

    socketRef.current = null;

    if (
      socket &&
      socket.readyState !== WebSocket.CLOSED &&
      socket.readyState !== WebSocket.CLOSING
    ) {
      socket.close(1000, "Component unmounted");
    }
  };
}, []);


  function connect() {
  const name = username.trim();

  if (!name) {
    alert("Enter a username");
    return;
  }

 if (
  socketRef.current &&
   
  (
    socketRef.current.readyState === WebSocket.OPEN ||
    socketRef.current.readyState === WebSocket.CONNECTING
  )
) {
  return;
}

  const socket = new WebSocket(
    `ws://localhost:8080?username=${encodeURIComponent(name)}`
  );
  setStatus("Connecting...");

  socketRef.current = socket;

  socket.onopen = () => {
    setStatus("Connected");
  };

  socket.onmessage = (event) => {
  try {
    const data = JSON.parse(event.data) as ServerMessage ;

    if ("type" in data) {
      switch (data.type) {
        case "onlineUsers":
          setOnlineUsers(data.users);
          break;

        case "privateMessage":
          setMessages((prev) => [
            ...prev,
            `[Private] ${data.from}: ${data.text}`,
          ]);
          break;

        case "roomMessage":
          setMessages((prev) => [
            ...prev,
            `[Room: ${data.room}] ${data.from}: ${data.text}`,
          ]);
          break;

        case "roomJoined":
          setMessages((prev) => [
            ...prev,
            `You joined room: ${data.room}`,
          ]);
          break;

        case "roomLeft":
          setMessages((prev) => [
            ...prev,
            `You left room: ${data.room}`,
          ]);
          break;

        case "error":
          setMessages((prev) => [
            ...prev,
            `Error: ${data.message}`,
          ]);
          break;
      }
    } else {
      setMessages((prev) => [
        ...prev,
        `${data.username}: ${data.text}`,
      ]);
    }
  } catch (error) {
    console.error("Failed to process server message:", error);
  }
};

  socket.onerror = () => {
    setStatus("Connection failed");
  };

 socket.onclose = () => {
  if (socketRef.current === socket) {
    socketRef.current = null;
    setStatus("Disconnected");
  }
};
}

function sendMessage() {
  const socket = socketRef.current;
  const text = message.trim();
  const to = recipient.trim();
  const roomName = room.trim();

  if (!socket || socket.readyState !== WebSocket.OPEN) {
    alert("Connect first");
    return;
  }

  if (!text) return;

  if (to) {
    socket.send(
      JSON.stringify({
        type: "private",
        to,
        text,
      })
    );
  } else if (roomName) {
    socket.send(
      JSON.stringify({
        type: "roomMessage",
        room: roomName,
        text,
      })
    );
  } else {
    socket.send(JSON.stringify({ text }));
  }

  setMessage("");
}


function joinRoom() {
  const socket = socketRef.current;
  const roomName = room.trim();

  if (!socket || socket.readyState !== WebSocket.OPEN) {
    alert("Connect first");
    return;
  }

  if (!roomName) return;

  socket.send(
    JSON.stringify({
      type: "joinRoom",
      room: roomName,
    })
  );
}

function leaveRoom() {
  const socket = socketRef.current;
  const roomName = room.trim();

  if (!socket || socket.readyState !== WebSocket.OPEN) {
    alert("Connect first");
    return;
  }

  if (!roomName) return;

  socket.send(
    JSON.stringify({
      type: "leaveRoom",
      room: roomName,
    })
  );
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

      <div>
  <h2>Room</h2>

  <input
    value={room}
    onChange={(e) => setRoom(e.target.value)}
    placeholder="Enter room name"
  />

  <button onClick={joinRoom}>Join Room</button>
  <button onClick={leaveRoom}>Leave Room</button>
</div>

      <section>
        <h2>Messages</h2>

          
        <ul>
          {messages.map((msg, index) => (
            <li key={index}>{msg}</li>
          ))}
        </ul>

        <input
  value={recipient}
  onChange={(e) => setRecipient(e.target.value)}
  placeholder="Recipient username (blank = everyone)"
/>

        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message"
        />
        <button onClick={sendMessage}>Send</button>
      </section>
    </main>
  );
}

export default App;
