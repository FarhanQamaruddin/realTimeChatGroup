// import { io } from "socket.io-client";

// const socket = io("http://localhost:3900");

// export default socket;
import { io } from "socket.io-client";

const socket = io("https://realtimechatgroup-production.up.railway.app");

export default socket;