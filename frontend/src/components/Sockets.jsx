import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import React from "react";

// Backend URL
const socket = io("http://localhost:8080");

function Sockets() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    // Connection event
    socket.on("connect", () => {
      console.log("Connected to backend:", socket.id);
    });

    // Listen for messages from server
    socket.on("message", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    // Cleanup on component unmount
    return () => {
      socket.off("message");
    };
  }, []);

  const sendMessage = () => {
    if (!input.trim()) return;
    // Emit event to backend
    socket.emit("chat", input);
    setInput("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>WebSocket Chat Practice</h1>
      <div
        style={{
          border: "1px solid #ccc",
          height: "200px",
          padding: "10px",
          overflowY: "scroll",
        }}
      >
        {messages.map((msg, i) => (
          <p key={i}>{msg}</p>
        ))}
      </div>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type a message"
        className="p-2 rounded-sm border border-gray-300"
      />
      <button onClick={sendMessage} className="px-4 py-2 rounded-sm bg-amber-200 text-balance border-amber-200 mt-2">Send</button>
    </div>
  );
}

export default Sockets;
