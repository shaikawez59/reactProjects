import { configureStore } from "@reduxjs/toolkit";
import TodoReducers from "./TodoSlice";
import reducer from "./TodoSlice";

export const Store = configureStore({
  reducer:TodoReducers
});
