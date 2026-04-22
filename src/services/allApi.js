import axiosConfig from "./axiosConfig";
import { baseUrl } from "./baseUrl";

export const registerUser = async (reqBody) => {
  return await axiosConfig("post", `${baseUrl}/registerUser`, reqBody);
};

export const getUserDetails = async () => {
  return await axiosConfig("get", `${baseUrl}/getUserDetails`);
};
