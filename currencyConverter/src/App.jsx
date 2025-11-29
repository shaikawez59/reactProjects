import { useState } from "react";
import UseCurrencyInfo from "./hooks/UseCurrencyInfo";
import IndexInput from "./components/IndexInput";

function App() {
  const [amount, setAmount] = useState(0);
  const [convertedAmount, setConvertedAmount] = useState(0);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [resultText, setResultText] = useState("");

  const options = UseCurrencyInfo(from);
  const values = Object.keys(options);

  const convertAmount = () => {
    const conversion = (amount * options[to]).toFixed(2);
    setConvertedAmount(conversion);
    setResultText(`${amount}${from}=${convertedAmount}${to}`);
  };

  const handleSubmit = (evt) => {
    evt.preventDefault();
    convertAmount();
  };

  const swap = () => {
    setTo(from);
    setFrom(to);
    setAmount(convertedAmount);
    setConvertedAmount(amount);
    setResultText("");
  };

  return (
    <>
      <main>
        <div className="container">
          <h1>Currency Converter</h1>
          <form onSubmit={handleSubmit}>
            <IndexInput
              label="From"
              amount={amount}
              selectCurrency={from}
              options={values}
              onAmountChange={(value) => {
                setAmount(value);
              }}
              onCurrencyChange={(value) => {
                setFrom(value);
              }}
            />
            <button type="button" onClick={swap}>
              Swap
            </button>
            <IndexInput
              label="To"
              amount={convertedAmount}
              selectCurrency={to}
              options={values}
              onCurrencyChange={(value) => {
                setTo(value);
              }}
            />
            <button type="submit">Convert</button>
          </form>
          <div className="result">
            <h1>{resultText}</h1>
          </div>
        </div>
      </main>
    </>
  );
}

export default App;
