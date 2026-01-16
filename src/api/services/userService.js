import axiosInstance from "api/axios";

// Get all owners
export const getAllOwnersData = async (page = 1, limit = 10) => {
    const response = await axiosInstance.get(
        `/owner?page=${page}&limit=${limit}`
    );
    return response.data;
};

// Get owner details by ID
export const getOwnerDetails = async (id) => {
    const response = await axiosInstance.get(`/owner/${id}`);
    return response.data;
}

// Approve owner
export const approveOwner = async (id) => {
    const response = await axiosInstance.post(`/approve/${id}`);
    return response.data;
}


// Delete owner
export const deleteOwner = async (id) => {
    console.log(id, "delete in service")
    const response = await axiosInstance.delete(`/owner/${id}`);
    console.log(response.data, "response in service")
    return response.data;
}

// Update owner
export const updateOwner = async (id, data) => {
    console.log(id, data, "update in service")
    const response = await axiosInstance.put(`/owner/${id}`, data);
    console.log(response.data, "response in service")
    return response.data;
}


// // Create new owner
// export const createOwner = async (data) => {
//     const response = await axiosInstance.post(`/owner`, data);
//     return response.data;
// }



