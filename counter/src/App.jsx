import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const addBtn = () => {
    setCount((prev) => {return  prev+4 });
    
  };
  const subBtn = () => {
    setCount((prev) => { return prev-4});
    
  };

  return (
    <>
      <h1>{count}</h1>
      <p>{count}</p>
      <h4>count: {count}</h4>
      <button onClick={addBtn}>add</button>
      <button onClick={subBtn}>subtract</button>
    </>
  );
}

export default App;
