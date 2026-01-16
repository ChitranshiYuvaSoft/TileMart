import axiosInstance from "api/axios";

// Create new branch
export const createBranch = async (data) => {
    const response = await axiosInstance.post(`/branch`, data);
    return response.data;
  };

// Get all branches with pagination
export const getAllBranches = async () => {
  const response = await axiosInstance.get(`/branch`);
  return response.data;
};

// Update branch
export const updateBranch = async (id, data) => {
    const response = await axiosInstance.put(`/branch/${id}`, data);
    return response.data;
  };

// Get single branch details
export const getBranchDetails = async (id) => {
  console.log(id, "id")
  const response = await axiosInstance.get(`/branch/${id}`);
  console.log(response.data)
  return response.data;
};

// Delete branch
export const deleteBranch = async (id) => {
  const response = await axiosInstance.delete(`/branch/${id}`);
  return response.data;
};

