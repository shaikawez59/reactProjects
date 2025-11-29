import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [weight, setWeight] = useState(0);
  const [height, setHeight] = useState(0);
  const [result, setResult] = useState(0);

  const handleSubmit = (evt) => {
    evt.preventDefault();
  };

  useEffect(() => {
    if (height > 0) {
      setResult(weight / ((height / 100) * (height / 100)).toFixed(2));
    } else {
      setResult(0);
    }
  }, [height, weight]);
  return (
    <>
      <main>
        <h1>BMI Calculator</h1>
        <form onSubmit={handleSubmit}>
          <label htmlFor="weight">Weight: {weight}kg</label>
          <input
            type="range"
            id="weight"
            value={weight}
            onChange={(evt) => {
              setWeight(Number(evt.target.value));
            }}
            min={0}
            max={200}
          />
          <label htmlFor="height">Height: {height}m</label>
          <input
            type="range"
            id="height"
            value={height}
            onChange={(evt) => {
              setHeight(Number(evt.target.value));
            }}
            min={0}
            max={250}
          />
        </form>
        <div className="result">
          <h3>Your Bmi is</h3>
          <p>
            <b>{result}</b>
          </p>
        </div>
      </main>
    </>
  );
}

export default App;
