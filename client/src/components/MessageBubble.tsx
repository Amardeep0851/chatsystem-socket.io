
function MessageBubble({ message }:{message:any}) {
  const isUser = message.role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`flex items-end gap-3 max-w-[80%] ${
          isUser ? "flex-row-reverse" : ""
        }`}
      >
        {!isUser && (
          <div className="h-8 w-8 rounded-full bg-indigo-500 flex items-center justify-center text-white font-semibold">
            {message.name?.[0] || "B"}
          </div>
        )}

        <div
          className={`${
            isUser ? "bg-indigo-600 text-white" : "bg-white border"
          } px-4 py-2 rounded-2xl shadow-sm`}
        >
          <div className="text-sm leading-relaxed whitespace-pre-wrap">
            {message.text}
          </div>
          <div
            className={`${
              isUser ? "text-indigo-100" : "text-gray-400"
            } text-[11px] mt-1 text-right`}
          >
            {message.time}
          </div>
        </div>

        {isUser && (
          <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center text-sm font-semibold text-gray-700">
            Y
          </div>
        )}
      </div>
    </div>
  );
}

export default MessageBubble