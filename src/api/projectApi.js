import axiosClient from "./axiosClient";

export async function getProjects() {
  const response = await axiosClient.get("/projects");
  return response.data;
}

export async function createProject(project) {
  const response = await axiosClient.post("/projects", project);
  return response.data;
}

export async function updateProject(id, project) {
  const response = await axiosClient.patch(`/projects/${id}`, project);
  return response.data;
}

export async function deleteProject(id) {
  await axiosClient.delete(`/projects/${id}`);
  return id;
}