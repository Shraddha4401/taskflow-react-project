import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  search: "",
  status: "ALL",
  priority: "ALL",
  selectedProject: "ALL",
};

const filterSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setSearch: (state, action) => { state.search = action.payload; },
    setStatus: (state, action) => { state.status = action.payload; },
    setPriority: (state, action) => { state.priority = action.payload; },
    setSelectedProject: (state, action) => { state.selectedProject = action.payload; },
    clearFilters: (state) => Object.assign(state, initialState),
  },
});

export const {
  setSearch, setStatus, setPriority, setSelectedProject, clearFilters,
} = filterSlice.actions;
export default filterSlice.reducer;