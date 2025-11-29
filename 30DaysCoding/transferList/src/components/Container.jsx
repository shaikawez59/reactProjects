import React, { useState } from "react";
import CheckBox from "./CheckBox";

function Container({ items, selectedItems, onSelect }) {
  return (
    <div>
      {items.map((item) => {
        return (
          <CheckBox
            key={item.id}
            item={item}
            isChecked={selectedItems.includes(item.id)}
            onChange={() => {
              onSelect(item.id);
            }}
          />
        );
      })}
    </div>
  );
}

export default Container;
