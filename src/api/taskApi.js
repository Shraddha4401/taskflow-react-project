import axiosClient from "./axiosClient";

export async function getTasks() {
  const response = await axiosClient.get("/tasks");
  return response.data;
}

export async function createTask(task) {
  const response = await axiosClient.post("/tasks", task);
  return response.data;
}

export async function updateTask(id, task) {
  const response = await axiosClient.patch(`/tasks/${id}`, task);
  return response.data;
}

export async function deleteTask(id) {
  await axiosClient.delete(`/tasks/${id}`);
  return id;
}