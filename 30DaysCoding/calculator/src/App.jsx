import { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const buttons = [
    "c",
    "del",
    "%",
    "/",
    "7",
    "8",
    "9",
    "*",
    "4",
    "5",
    "6",
    "-",
    "1",
    "2",
    "3",
    "+",
    "0",
    "00",
    ".",
    "=",
  ];

  const handleClick = (evt) => {
    const value = evt.target.textContent;
    if (value === "c") {
      setInput("");
    } else if (value === "del") {
      setInput(input.slice(0, -1));
    } else if (value === "=") {
      performCalculation(input);
    } else {
      setInput((prevVal) => {
        return prevVal + value;
      });
    }
  };

  const performCalculation = (input) => {
    const operators = ["+", "-", "*", "/"];
    let operator = null;
    let result = null;

    for (let i = 0; i < input.length; i++) {
      if (operators.includes(input[i])) {
        operator = input[i];
        break;
      }
    }
    if (operator) {
      const [operand1, operand2] = input.split(operator).map((num) => {
        return parseFloat(num);
      });

      switch (operator) {
        case "+":
          result = operand1 + operand2;
          break;
        case "-":
          result = operand1 - operand2;
          break;
        case "*":
          result = operand1 * operand2;
          break;
        case "/":
          result = operand1 / operand2;
          break;

        default:
          "Error";
          break;
      }
    } else {
      result = parseFloat(input);
    }
    setInput(result.toString());
  };

  return (
    <>
      <main>
        <div className="calculator">
          <input
            type="text"
            placeholder="0"
            value={input}
            readOnly
            className="border"
          />
          {buttons.map((btn, i) => {
            return (
              <button onClick={handleClick} key={i}>
                {btn}
              </button>
            );
          })}
        </div>
      </main>
    </>
  );
}

export default App;
