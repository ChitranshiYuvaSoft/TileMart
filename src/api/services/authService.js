import axiosInstance from "api/axios";

// owner Register
export const ownerRegister = async (data) => {
    console.log(data);
    const response = await axiosInstance.post(`/owner`, data);
    console.log(response.data)
    return response.data;
}

export const login = async (data) => {
    console.log(data);
    const response = await axiosInstance.post(`/login`, data);
    console.log(response.data)
    return response.data;
}