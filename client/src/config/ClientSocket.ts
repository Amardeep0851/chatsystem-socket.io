import {io }from 'socket.io-client';
const Socket = io(import.meta.env.VITE_WEBAPP_SERVER_URL); 

export default Socket;