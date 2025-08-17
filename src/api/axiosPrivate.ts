import axios from "axios";

const STORAGE_KEY = "token";
// axios.defaults.baseURL = import.meta.env.VITE_PUBLIC_BACKEND_URL;

// console.log("axios.defaults.baseURL", axios.defaults.baseURL);
const axiosPrivate = axios.create({
  baseURL: import.meta.env.VITE_PUBLIC_BACKEND_URL, // should be like: https://backend.launcheleven.com/api
});

axiosPrivate.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(STORAGE_KEY);
    if (token) {
      config.headers!.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosPrivate.interceptors.response.use(
  function (response) {
    return response;
  },
  function (error) {
    console.log("error >>> ", error);
    if (
      error.response.status == 401 &&
      error.response.data.status == "fail" &&
      error.response.data.message.name == "TokenExpiredError"
    ) {
      window.location.href = "/auth";
    } else {
      return Promise.reject(error);
    }
  }
);

export default axiosPrivate;
