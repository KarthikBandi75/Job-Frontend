import axios from "axios";

const API = axios.create({
  baseURL: "https://job-backend-production.up.railway.app/api/jobs",
});

export const fetchJobs = (filters) => API.get("/all", { params: filters });
export const createJob = (jobData) => API.post("/create", jobData);
export const getJobById = (id) => API.get(`/${id}`);
export const updateJob = (id, jobData) => API.put(`/${id}`, jobData);
export const deleteJob = (id) => API.delete(`/${id}`);
