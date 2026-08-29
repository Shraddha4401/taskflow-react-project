import axiosClient from "./axiosClient";

export async function loginUser(credentials) {
  const response = await axiosClient.get("/users", {
    params: { email: credentials.email, password: credentials.password },
  });

  const user = response.data[0];

  if (!user) {
    throw new Error("Invalid email or password.");
  }

  return {
    user,
    token: `demo-token-${user.id}`,
  };
}