import { useId, useState } from "react";
import { nanoid } from "@reduxjs/toolkit";
import "./App.css";

function App() {
  const [expense, setExpense] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [expenseList, setExpenseList] = useState([]);
  const handleSubmit = (evt) => {
    evt.preventDefault();
    setExpenseList((prevVal) => {
      return [
        ...prevVal,
        {
          idVal: Date.now(),
          description: expense,
          categoryVal: category,
          amountVal: amount,
        },
      ];
    });
    setExpense("");
    setAmount("");
    setCategory("");
  };

  const handleDelete = (id) => {
    setExpenseList((prevVal) => {
      return prevVal.filter((obj) => {
        return obj.idVal !== id;
      });
    });
  };
  return (
    <>
      <main>
        <div className="container">
          <h1>Expense Tracker</h1>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              value={expense}
              placeholder="add your expenses"
              className="border"
              onChange={(evt) => {
                setExpense(evt.target.value);
              }}
              required
            />
            <select
              required
              value={category}
              onChange={(evt) => {
                setCategory(evt.target.value);
              }}
            >
              <option value="">Select Category</option>
              <option value="home">Home</option>
              <option value="rent">Rent</option>
              <option value="education">Education</option>
              <option value="others">others</option>
            </select>
            <input
              type="number"
              placeholder="Amount"
              value={amount}
              onChange={(evt) => {
                setAmount(Number(evt.target.value));
              }}
              required
            />
            <button type="submit">Add Expense</button>
          </form>
          <div className="expenseList">
            <ul>
              {expenseList.map((exp) => {
                return (
                  <li key={exp.idVal}>
                    <span>{exp.description}</span>
                    <span>{exp.categoryVal}</span>
                    <span>{exp.amountVal}</span>
                    <button
                      onClick={() => {
                        handleDelete(exp.idVal);
                      }}
                    >
                      Delete
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </main>
    </>
  );
}

export default App;
