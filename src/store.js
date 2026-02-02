import { configureStore } from "@reduxjs/toolkit";
import tasksReducer from "../src/tasksSlice";

export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
  },
});
