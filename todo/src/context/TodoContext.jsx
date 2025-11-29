import React, { useContext } from "react";
import { createContext } from "react";

const TodoContext = createContext({
  todos: [
    {
      id: 1,
      text: "hello world",
      completed: false,
    },
  ],
  addTodo: () => {},
  updateTodo: () => {},
  deleteTodo: () => {},
  toggleComplete: () => {},
});

export const TodoContextProvider = TodoContext.Provider;
export default function useTodo() {
  return useContext(TodoContext);
}
