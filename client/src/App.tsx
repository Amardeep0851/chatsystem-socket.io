import { useState, useRef, useEffect } from "react";
import Socket from "./config/ClientSocket";



function App() {
  const [value, setValue] = useState("data")
  useEffect(() => {
    Socket.on("message", (data) => {
    setValue(data);
  })
  },[Socket])
  return (
    <div>
      {value}
    </div>
  )
}

export default App

// ChatTemplate.jsx
// Single-file React component (default export) using Tailwind CSS for styling.
// Drop this component into a React 19 app (ensure Tailwind is configured).

// export default function ChatTemplate() {
  
//   const [messages, setMessages] = useState([
//     {
//       id: 1,
//       role: "assistant",
//       name: "Bot",
//       text: "Hey! Welcome — ask me anything.",
//       time: new Date().toLocaleTimeString(),
//     },
//     {
//       id: 2,
//       role: "user",
//       name: "You",
//       text: "Hi — show me an example chat template.",
//       time: new Date().toLocaleTimeString(),
//     },
//   ]);

//   const [input, setInput] = useState("");
//   const [isTyping, setIsTyping] = useState(false);
//   const [attachedFile, setAttachedFile] = useState(null);
//   const listRef = useRef(null);

//   // Scroll to bottom when messages change



//   useEffect(() => {
//     if (listRef.current) {
//       listRef.current.scrollTop = listRef.current.scrollHeight;
//     }
//   }, [messages, isTyping]);

//   function sendMessage() {
//     if (!input.trim() && !attachedFile) return;

//     const newMsg = {
//       id: Date.now(),
//       role: "user",
//       name: "You",
//       text: input.trim() || (attachedFile ? `Sent file: ${attachedFile.name}` : ""),
//       time: new Date().toLocaleTimeString(),
//       file: attachedFile ? { name: attachedFile.name, size: attachedFile.size } : null,
//     };
    
//     setMessages((m) => [...m, newMsg]);
//     setInput("");
//     setAttachedFile(null);

//     // Mock assistant reply
//     setIsTyping(true);
//     setTimeout(() => {
//       setMessages((m) => [
//         ...m,
//         {
//           id: Date.now() + 1,
//           role: "assistant",
//           name: "Bot",
//           text: generateMockReply(newMsg.text),
//           time: new Date().toLocaleTimeString(),
//         },
//       ]);
//       setIsTyping(false);
//     }, 800 + Math.random() * 900);
//   }

//   function generateMockReply(userText) {
//     if (!userText) return "Nice file — got it!";
//     if (userText.toLowerCase().includes("hello") || userText.toLowerCase().includes("hi"))
//       return "Hello! How can I help you today?";
//     return `You said: "${userText}" — here's a friendly echo as a demo.`;
//   }

//   function handleFileChange(e) {
//     const file = e.target.files?.[0];
//     if (file) setAttachedFile(file);
//   }

//   function handleKeyDown(e) {
//     if (e.key === "Enter" && !e.shiftKey) {
//       e.preventDefault();
//       sendMessage();
//     }
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
//       <div className="w-full max-w-3xl bg-white rounded-2xl shadow-lg ring-1 ring-black/5 overflow-hidden">
//         {/* Header */}
//         <div className="flex items-center gap-3 px-4 py-3 border-b">
//           <div className="flex items-center gap-3">
//             <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-sky-400 flex items-center justify-center text-white font-semibold">B</div>
//             <div>
//               <div className="text-sm font-semibold">Chat</div>
//               <div className="text-xs text-gray-500">Online</div>
//             </div>
//           </div>
//           <div className="ml-auto flex items-center gap-2">
//             <button className="text-sm px-3 py-1 rounded-md hover:bg-gray-50">New chat</button>
//             <button className="text-sm px-3 py-1 rounded-md hover:bg-gray-50">Settings</button>
//           </div>
//         </div>

//         {/* Chat area */}
//         <div className="flex flex-col h-[60vh] md:h-[70vh]">
//           <div ref={listRef} className="flex-1 overflow-y-auto px-4 py-6 space-y-4 bg-gradient-to-b from-white to-gray-50">
//             {messages.map((m) => (
//               <MessageBubble key={m.id} message={m} />
//             ))}

//             {isTyping && (
//               <div className="flex items-start gap-3">
//                 <div className="h-8 w-8 rounded-full bg-indigo-500 flex items-center justify-center text-white text-xs font-semibold">B</div>
//                 <div className="bg-white/90 px-3 py-2 rounded-lg shadow-sm border border-gray-100">
//                   <TypingDots />
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Composer */}
//           <div className="border-t px-4 py-3 bg-white">
//             <div className="flex items-center gap-3">
//               <label className="relative">
//                 <input type="file" className="sr-only" onChange={handleFileChange} />
//                 <div className="p-2 rounded-md hover:bg-gray-50 cursor-pointer" title="Attach file">
//                   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" viewBox="0 0 20 20" fill="currentColor">
//                     <path d="M8.5 6.5a3 3 0 116 0v6a2.5 2.5 0 11-5 0V7a1.5 1.5 0 013 0v5" />
//                   </svg>
//                 </div>
//               </label>

//               <div className="flex-1">
//                 <textarea
//                   value={input}
//                   onChange={(e) => setInput(e.target.value)}
//                   onKeyDown={handleKeyDown}
//                   rows={1}
//                   placeholder="Type a message... (press Enter to send)"
//                   className="w-full resize-none rounded-xl border px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-300"
//                 />
//                 {attachedFile && (
//                   <div className="mt-2 text-xs text-gray-600 flex items-center gap-2">
//                     <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-500" viewBox="0 0 20 20" fill="currentColor">
//                       <path d="M8.5 6.5a3 3 0 116 0v6a2.5 2.5 0 11-5 0V7a1.5 1.5 0 013 0v5" />
//                     </svg>
//                     <span>{attachedFile.name} • {(attachedFile.size / 1024).toFixed(1)} KB</span>
//                     <button onClick={() => setAttachedFile(null)} className="ml-auto text-indigo-600 hover:underline text-xs">Remove</button>
//                   </div>
//                 )}
//               </div>

//               <div className="flex items-center gap-2">
//                 <button onClick={sendMessage} className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-sm focus:outline-none">
//                   <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
//                   </svg>
//                   <span className="hidden sm:inline">Send</span>
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// function MessageBubble({ message }) {
//   const isUser = message.role === "user";
//   return (
//     <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
//       <div className={`flex items-end gap-3 max-w-[80%] ${isUser ? "flex-row-reverse" : ""}`}>
//         {!isUser && (
//           <div className="h-8 w-8 rounded-full bg-indigo-500 flex items-center justify-center text-white font-semibold">{message.name?.[0] || "B"}</div>
//         )}

//         <div className={`${isUser ? "bg-indigo-600 text-white" : "bg-white border"} px-4 py-2 rounded-2xl shadow-sm`}> 
//           <div className="text-sm leading-relaxed whitespace-pre-wrap">{message.text}</div>
//           <div className={`${isUser ? "text-indigo-100" : "text-gray-400"} text-[11px] mt-1 text-right`}>{message.time}</div>
//         </div>

//         {isUser && (
//           <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center text-sm font-semibold text-gray-700">Y</div>
//         )}
//       </div>
//     </div>
//   );
// }

// function TypingDots() {
//   return (
//     <div className="flex items-center gap-1">
//       <span className="h-2 w-2 rounded-full animate-pulse bg-gray-500/80 inline-block" />
//       <span className="h-2 w-2 rounded-full animate-pulse bg-gray-500/60 inline-block delay-75" />
//       <span className="h-2 w-2 rounded-full animate-pulse bg-gray-500/40 inline-block delay-150" />
//     </div>
//   );
// }
