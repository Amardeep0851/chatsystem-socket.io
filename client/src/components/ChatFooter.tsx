import React from 'react';

interface ChatFooterProps {
  setInput:(e:string) => void;
  handleKeyDown:React.KeyboardEventHandler<HTMLTextAreaElement>;
  input:string;
  sendMessage:() => void
}

function ChatFooter({
  setInput,
  handleKeyDown,
  input,
  sendMessage
}:ChatFooterProps) {
  return (
    <div className="border-t px-4 py-3 bg-white">
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  rows={1}
                  placeholder="Type a message... (press Enter to send)"
                  className="w-full resize-none rounded-xl border px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-300"
                />
                
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={sendMessage}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-sm focus:outline-none"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                  <span className="hidden sm:inline">Send</span>
                </button>
              </div>
            </div>
          </div>
  )
}

export default ChatFooter