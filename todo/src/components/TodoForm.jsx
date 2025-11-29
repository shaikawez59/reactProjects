import React, { useState } from "react";
import useTodo from "../context/TodoContext";

function TodoForm() {
  const { addTodo } = useTodo();
  const [todoText, setTodoText] = useState("");
  const handleSubmit = (evt) => {
    evt.preventDefault();
    if (!todoText.trim()) {
      return;
    }
    addTodo(todoText);
    setTodoText("");
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          className="border"
          placeholder="Enter your tasks"
          value={todoText}
          onChange={(evt) => {
            setTodoText(evt.target.value);
          }}
        />
        <button type="submit">Add</button>
      </form>
    </div>
  );
}

export default TodoForm;
