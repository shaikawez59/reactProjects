import React, { useId } from "react";

function IndexInput({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  selectCurrency = "usd",
  options = [],
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor="userInput">{label}</label>
      <input
      className="border"
        type="number"
        id="userInput"
        value={amount}
        onChange={(evt) => {
          onAmountChange && onAmountChange(evt.target.value);
        }}
      />
      <select
        id={id}
        value={selectCurrency}
        onChange={(evt) => {
          onCurrencyChange && onCurrencyChange(evt.target.value);
        }}
      >
        {options.map((option) => {
          return (
            <>
              <option value={option} key={option}>
                {option.toUpperCase()}
              </option>
            </>
          );
        })}
      </select>
    </div>
  );
}

export default IndexInput;
