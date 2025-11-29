import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeTodo } from "../context/TodoSlice";

function Todos() {
  const todos = useSelector((state) => {
    return state.todos;
  });
  const dipatch = useDispatch();
  return (
    <div>
      {todos.map((todo) => {
        return (
          <li key={todo.id}>
            <div>{todo.text}</div>
            <button
              onClick={() => {
                dipatch(removeTodo(todo.id));
              }}
            >
              Delete
            </button>
          </li>
        );
      })}
    </div>
  );
}

export default Todos;
