import { useState, useRef, useEffect } from "react";
import {useNavigate, useParams} from "react-router-dom"

import Socket from "../config/ClientSocket";
import ChatFooter from "../components/ChatFooter";
import ChatHeader from "../components/ChatHeader";
import MessageBubble from "../components/MessageBubble";
import OnlineUsers from "../components/OnlineUsers";

export default function ChatTemplate() {
  const navigation = useNavigate()
  const {userId} = useParams();
  const [input, setInput] = useState("");
  const [userId1, setUserId1] = useState<null | string>(null);
  const listRef = useRef<null | HTMLInputElement>(null);
  const [activeUsers, setActiveUsers] = useState([]);
  const [messages, setMessages] = useState<
    {
      id: string;
      otherId?:string;
      name?: string;
      text: string;
      time: string;
    }[]
  >([]);

  

  // Scroll to bottom when messages change

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    Socket.on("message", (data) => {
      setMessages((prev) => [...prev, data])
    });
  }, []);

  useEffect(() => {
    // 1️⃣ Check for existing userId
    let storedId = localStorage.getItem("userId");

    if (!storedId) {
      // 2️⃣ Create new ID and save it
      storedId = Date.now().toString();
      localStorage.setItem("userId", storedId);
    }

    // 3️⃣ Save it in React state
    setUserId1(storedId);

    // 4️⃣ Emit registration event
    Socket.emit("register", storedId);

    // 5️⃣ Listen for active users list
    
    Socket.on("active_users", (users) => {
      setActiveUsers(users);
    });

    // 6️⃣ Cleanup listener on unmount
    return () => {
      Socket.off("active_users", (users) => {
      setActiveUsers(users);
    });
    };
  }, []);

  function sendMessage() {
    if (!input.trim()) return;
    if (!userId1) return;

    const newMsg = {
      id: Math.round(Math.random() * 1000000000000000000).toString(),
      otherId:userId?.toString(),
      name: userId1?.toString(),
      text: input.trim(),
      time: new Date().toLocaleTimeString(),
    };

    setMessages((m) => [...m, newMsg]);
    setInput("");
    fetch(`${import.meta.env.VITE_WEBAPP_SERVER_URL}/message`, {
      method: "POST",
      body: JSON.stringify({ data: newMsg }),
      headers: {
        "content-type": "application/json",
      },
    });
  }
  function handleKeyDown(e: any) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  function handleUserClickChat(userId1:string){
   navigation(`/${userId1}`)
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      {/* 🧍‍♂️ Active users sidebar */}
      <OnlineUsers activeUsers={activeUsers} currentUser={userId1} handleUserClickChat={handleUserClickChat} />

      {/* chatboard */}
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-lg ring-1 ring-black/5 overflow-hidden">
        {/* Header */}
        <ChatHeader />

        {/* Chat area */}
        <div className="flex flex-col h-[60vh] md:h-[70vh]">
          <div 
            ref={listRef}
            className="flex-1 overflow-y-auto px-4 py-6 space-y-4 bg-gradient-to-b from-white to-gray-50"
          >
            {messages.map((m, i) => (
              <MessageBubble key={i} message={m} />
            ))}
          </div>

          {/* footer */}
          <ChatFooter
            setInput={setInput}
            handleKeyDown={handleKeyDown}
            input={input}
            sendMessage={sendMessage}
          />
        </div>
      </div>
    </div>
  );
}
