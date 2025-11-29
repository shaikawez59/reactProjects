import { useState, useEffect } from "react";
import "./App.css";
import { TodoContextProvider } from "./context/TodoContext";
import TodoForm from "./components/TodoForm";
import TodoItem from "./components/TodoItem";

function App() {
  const [todos, setTodos] = useState([]);
  const addTodo = (todoText) => {
    setTodos((prevTodos) => {
      return [
        ...prevTodos,
        { id: Date.now(), completed: false, text: todoText },
      ];
    });
  };
  const updateTodo = (id, updatedText) => {
    setTodos((prevTodos) => {
      return prevTodos.map((todoObj) => {
        return todoObj.id === id ? { ...todoObj, text: updatedText } : todoObj;
      });
    });
  };
  const deleteTodo = (id) => {
    setTodos((prevTodos) => {
      return prevTodos.filter((todoObj) => {
        return todoObj.id !== id;
      });
    });
  };
  const toggleComplete = (id) => {
    setTodos((prevTodos) => {
      return prevTodos.map((todoObj) => {
        return todoObj.id === id
          ? { ...todoObj, completed: !todoObj.completed }
          : todoObj;
      });
    });
  };
  useEffect(() => {
    const savedTodos = JSON.parse(localStorage.getItem("todos"));
    if (savedTodos?.length) setTodos(savedTodos);
  }, []);
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);
  return (
    <TodoContextProvider
      value={{ todos, addTodo, updateTodo, deleteTodo, toggleComplete }}
    >
      <TodoForm />
      {todos.map((todoObj) => {
        return <TodoItem todo={todoObj} key={todoObj.id} />;
      })}
    </TodoContextProvider>
  );
}

export default App;
