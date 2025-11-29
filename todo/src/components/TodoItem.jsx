import React, { useState } from "react";
import useTodo from "../context/TodoContext";

function TodoItem({ todo }) {
  const { updateTodo, deleteTodo, toggleComplete } = useTodo();
  const [updatedText, setUpdatedText] = useState(todo.text);
  const [isEditable, setIsEditable] = useState(false);
  const editTodo = () => {
    updateTodo(todo.id, updatedText);
    setIsEditable(false);
  };
  return (
    <div>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => {
          toggleComplete(todo.id);
        }}
      />
      <input
        type="text"
        value={updatedText}
        onChange={(evt) => {
          setUpdatedText(evt.target.value);
        }}
        readOnly={!isEditable}
        disabled={todo.completed}
        className={`${
          todo.completed
            ? "line-through text-gray-400"
            : isEditable
            ? "border-indigo-400"
            : "border-transparent"
        }`}
      />
      <button
        onClick={() => {
          isEditable ? editTodo() : setIsEditable(true);
        }}
        disabled={todo.completed}
      >
        {isEditable ? "save" : "edit"}
      </button>
      <button
        onClick={() => {
          deleteTodo(todo.id);
        }}
      >
        Delete
      </button>
    </div>
  );
}

export default TodoItem;
