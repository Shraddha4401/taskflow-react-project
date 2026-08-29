import axiosClient from "./axiosClient";

export async function getUsers() {
  const response = await axiosClient.get("/users");
  return response.data;
}