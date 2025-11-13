import axios from "axios";
import { appConfig } from "utils/config";

const apiClient = axios.create({
  baseURL: appConfig.apiUrl
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error?.response?.data?.message || error?.response?.data?.error;

    if (error.status === 405) {
      error.message = message || "Method not allowed, please try again later";
      return Promise.reject(error);
    }

    error.message = typeof message === "string" ? message : "Failed to fetch data";
    return Promise.reject(error);
  }
);

export default apiClient;
