import { createSlice } from "@reduxjs/toolkit";

const savedUser = localStorage.getItem("taskflow_user");
const savedToken = localStorage.getItem("taskflow_token");

const initialState = {
  user: savedUser ? JSON.parse(savedUser) : null,
  token: savedToken || null,
  isAuthenticated: Boolean(savedToken),
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      localStorage.setItem("taskflow_user", JSON.stringify(action.payload.user));
      localStorage.setItem("taskflow_token", action.payload.token);
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      localStorage.removeItem("taskflow_user");
      localStorage.removeItem("taskflow_token");
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;