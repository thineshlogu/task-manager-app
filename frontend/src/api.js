import axios from "axios";

const API = axios.create({
    baseURL: "https://task-manager-app-orpin-beta.vercel.app/api",
});

export default API;