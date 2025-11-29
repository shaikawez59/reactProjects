import React from "react";

function CheckBox({ item, isChecked, onChange }) {
  return (
    <div>
      <input type="checkbox" checked={isChecked} onChange={onChange} />
      {item.name}
    </div>
  );
}

export default CheckBox;
