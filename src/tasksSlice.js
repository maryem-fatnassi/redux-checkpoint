import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  list: [],
  filter: "all",
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.list.push(action.payload);
    },

    toggleDone: (state, action) => {
      const task = state.list.find(t => t.id === action.payload);
      task.isDone = !task.isDone;
    },

    editTask: (state, action) => {
      const { id, description } = action.payload;
      const task = state.list.find(t => t.id === id);
      task.description = description;
    },

    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
});

export const { addTask, toggleDone, editTask, setFilter } =
  tasksSlice.actions;

export default tasksSlice.reducer;
