import React from 'react'

function ChatHeader() {
  return (
    <div className="flex items-center gap-3 px-4 py-3 border-b">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-sky-400 flex items-center justify-center text-white font-semibold">
              B
            </div>
            <div>
              <div className="text-sm font-semibold">Chat</div>
              <div className="text-xs text-gray-500">Online</div>
            </div>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <button className="text-sm px-3 py-1 rounded-md hover:bg-gray-50">
              New chat
            </button>
            <button className="text-sm px-3 py-1 rounded-md hover:bg-gray-50">
              Settings
            </button>
          </div>
        </div>
  )
}

export default ChatHeader