import axiosInstance from "./axios";

axiosInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");
        console.log(token, "interceptors")
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        // ngrok fix
        config.headers["ngrok-skip-browser-warning"] = "true";
        return config;
    },
    (error) => Promise.reject(error)
)


axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        // if (error.response?.status === 401) {
        //     localStorage.removeItem("token");
        //     window.location.href = "/";
        //   }
        //   return Promise.reject(error);
        console.error("API ERROR:", error.response);
        return Promise.reject(error);
    }
)