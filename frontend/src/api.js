import axios from "axios";

const API = axios.create({
    baseURL: "https://task-manager-71xqj43pc-thineshlogu.vercel.app/api",
});

export default API;