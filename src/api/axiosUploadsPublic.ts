import axios from "axios";

export const axiosUploadsPublic = axios.create({
  baseURL: import.meta.env.VITE_PUBLIC_UPLOADS_URL,
  headers: {
    "Content-Type": "multipart/form-data",
  },
});