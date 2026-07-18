import axios from "axios";

const backendUrl = import.meta.env.VITE_BACKEND_URL;

const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

export const getProfile = async () => {
  const { data } = await axios.get(
    `${backendUrl}/api/user/profile`,
    authHeader()
  );

  return data;
};

export const updateProfile = async (payload) => {
  const { data } = await axios.put(
    `${backendUrl}/api/user/profile`,
    payload,
    authHeader()
  );

  return data;
};

export const uploadProfileImage = async (formData) => {
  const { data } = await axios.put(
    `${backendUrl}/api/user/profile/image`,
    formData,
    {
      headers: {
        token: localStorage.getItem("token"),
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return data;
};

export const removeProfileImage = async () => {
  const { data } = await axios.delete(
    `${backendUrl}/api/user/profile/image`,
    authHeader()
  );

  return data;
};

export const addAddress = async (payload) => {
  const { data } = await axios.post(
    `${backendUrl}/api/user/address`,
    payload,
    authHeader()
  );

  return data;
};

export const updateAddress = async (id, payload) => {
  const { data } = await axios.put(
    `${backendUrl}/api/user/address/${id}`,
    payload,
    authHeader()
  );

  return data;
};

export const deleteAddress = async (id) => {
  const { data } = await axios.delete(
    `${backendUrl}/api/user/address/${id}`,
    authHeader()
  );

  return data;
};

export const setDefaultAddress = async (id) => {
  const { data } = await axios.patch(
    `${backendUrl}/api/user/address/default/${id}`,
    {},
    authHeader()
  );

  return data;
};

export const changePassword = async (payload) => {
  const { data } = await axios.put(
    `${backendUrl}/api/user/change-password`,
    payload,
    authHeader()
  );

  return data;
};

export const logoutUser = async () => {
  const { data } = await axios.post(
    `${backendUrl}/api/user/logout`,
    {},
    authHeader()
  );

  return data;
};

export const deleteAccount = async (payload) => {
  const { data } = await axios.delete(
    `${backendUrl}/api/user/delete-account`,
    {
      ...authHeader(),
      data: payload,
    }
  );

  return data;
};