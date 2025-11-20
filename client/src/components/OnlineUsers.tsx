
interface OnlineUsersProps {
  activeUsers:string[];
  currentUser:string | null;
  handleUserClickChat:(userId:string) => void
}
function OnlineUsers({activeUsers, currentUser, handleUserClickChat}:OnlineUsersProps) {
  
  return (
    <div className="hidden md:flex flex-col w-64 h-[70vh] bg-white rounded-2xl shadow-lg ring-1 ring-black/5 overflow-hidden mr-4">
        <div className="px-4 py-3 border-b font-semibold text-gray-700 bg-gray-50">
          Online Users ({activeUsers.length-1})
        </div>
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {activeUsers.length === 0 ? (
            <div className="text-gray-400 text-sm text-center mt-6">No one online</div>
          ) : (
            activeUsers.map((userId) => {
              if(currentUser === userId){
                return 
              }
              return (
              <div
                key={userId}
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition cursor-pointer"
                onClick={() => handleUserClickChat(userId)}
              >
                <div className="h-3 w-3 rounded-full bg-green-500"></div>
                <div className="flex-1 text-sm font-medium text-gray-700 truncate">
                  {userId}
                </div>
                <button
                  title="Start chat"
                  className="text-xs px-2 py-1 bg-indigo-100 text-indigo-600 rounded-md hover:bg-indigo-200"
                  onClick={() => alert(`Start chat with ${userId}`)}
                >
                  Chat
                </button>
              </div>
            )
            })
          )}
        </div>
      </div>
  )
}

export default OnlineUsers