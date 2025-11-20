  import { useState, useEffect } from "react";
  import {useNavigate} from "react-router-dom"

  import Socket from "./config/ClientSocket";

  export default function ChatTemplate() {
    const navigation = useNavigate()
    const [userId, setUserId] = useState<null | string>(null);
    const [activeUsers, setActiveUsers] = useState([]);
    
    


    useEffect(() => {
      // 1️⃣ Check for existing userId
      let storedId = localStorage.getItem("userId");

      if (!storedId) {
        // 2️⃣ Create new ID and save it
        storedId = Date.now().toString();
        localStorage.setItem("userId", storedId);
      }

      // 3️⃣ Save it in React state
      setUserId(storedId);

      // 4️⃣ Emit registration event
      Socket.emit("register", storedId);

      // 5️⃣ Listen for active users list
      
      Socket.on("active_users", (users) => {
        setActiveUsers(users);
      });
      console.log(activeUsers);
      

      // 6️⃣ Cleanup listener on unmount
      return () => {
        Socket.off("active_users", (users) => {
        setActiveUsers(users);
      });
      };

    }, []);
    
    useEffect(() => {
    if (activeUsers.length > 1 && userId) {
      // find someone else to chat with
      const firstOtherUser = activeUsers.find((u) => u !== userId);
      console.log(firstOtherUser);
      if (firstOtherUser) {
        navigation(`/${firstOtherUser}`);
      }
    }
  }, [activeUsers]);
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
        Wait for new user to come.      
      </div>
    );
  }
