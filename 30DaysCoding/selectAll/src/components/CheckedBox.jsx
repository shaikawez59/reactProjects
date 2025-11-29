import React from "react";

function CheckedBox({ label, onChange, checked }) {
  return (
    <div>
      <label htmlFor="input">{label}</label>
      <input
        id="input"
        type="checkbox"
        checked={checked}
        onChange={(evt) => {
          onChange(evt.target.checked);
        }}
      />
    </div>
  );
}

export default CheckedBox;
