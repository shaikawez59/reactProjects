import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../context/TodoSlice";

function TodoForm() {
  const [input, setInput] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (evt) => {
    evt.preventDefault();
    dispatch(addTodo(input));
    setInput("");
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="enter your tasks"
          value={input}
          onChange={(evt) => {
            setInput(evt.target.value);
          }}
        />
        <button type="submit">Add</button>
      </form>
    </div>
  );
}

export default TodoForm;
