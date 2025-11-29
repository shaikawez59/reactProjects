import "./App.css";
import { useState } from "react";

function App() {
  const [color, setColor] = useState("gray");
  const body = document.querySelector("body");
  body.style.backgroundColor = color;

  return (
    <>
      <div className="container flex gap-2">
        <button
          onClick={(e) => {
            setColor(e.target.id);
          }}
          id="red"
          className="border p-1 bg-red-500"
        >
          Red
        </button>
        <button
          id="blue"
          className="border p-1 bg-blue-500"
          onClick={(e) => {
            setColor(e.target.id);
          }}
        >
          Blue
        </button>
        <button
          id="orange"
          className="border p-1 bg-orange-500"
          onClick={(e) => {
            setColor(e.target.id);
          }}
        >
          Orange
        </button>
        <button
          id="pink"
          className="border p-1 bg-pink-500"
          onClick={(e) => {
            setColor(e.target.id);
          }}
        >
          Pink
        </button>
        <button
          id="violet"
          className="border p-1 bg-violet-500"
          onClick={(e) => {
            setColor(e.target.id);
          }}
        >
          Violet
        </button>
        <button
          id="purple"
          className="border p-1 bg-purple-500"
          onClick={(e) => {
            setColor(e.target.id);
          }}
        >
          Purple
        </button>
        <button
          id="green"
          className="border p-1 bg-green-500"
          onClick={(e) => {
            setColor(e.target.id);
          }}
        >
          Green
        </button>
        <button
          id="yellow"
          className="border p-1 bg-yellow-500"
          onClick={(e) => {
            setColor(e.target.id);
          }}
        >
          Yellow
        </button>
      </div>
    </>
  );
}

export default App;
