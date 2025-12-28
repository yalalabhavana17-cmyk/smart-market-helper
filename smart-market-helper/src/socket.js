// single socket instance used across app
import { io } from "socket.io-client";
const URL = process.env.REACT_APP_API_URL || "http://localhost:5000";
const socket = io(URL, { autoConnect: true });
export default socket;
