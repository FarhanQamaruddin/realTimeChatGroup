// import { io } from "socket.io-client";

// const socket = io("http://localhost:3900");

// export default socket;
// import { io } from "socket.io-client";

// const socket = io("https://realtimechatgroup-production.up.railway.app");

// export default socket;
import { io } from "socket.io-client";

const isLocalhost =
  window.location.hostname === "localhost" ||
  window.location.hostname === "127.0.0.1";

const SOCKET_URL = isLocalhost
  ? "http://localhost:3900"
  : "https://realtimechatgroup-production.up.railway.app";

const socket = io(SOCKET_URL);

export default socket;
