import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8009",
});

export const getHumans = () => api.get("/humans").then((res) => res.data.data);
export const getHuman = (humanNo) =>
  api.get(`/humans/${humanNo}`).then((res) => res.data.data);

//post 객체를 보내야함
export const createHuman = (human) => api.post("/humans", human);

export const deleteHuman = (humanNo) => api.delete(`/humans/${humanNo}`);

export const updateHuman = (human) =>
  api.patch(`/humans/${human.humanNo}`, human);
