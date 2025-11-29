import React, { useState } from "react";
import Container from "./Container";
import Controls from "./Controls";

function TransferList({ initialItems }) {
  const [leftItems, setLeftItems] = useState(initialItems);
  const [rightItems, setRightItems] = useState([]);
  const [selectedLeft, setSelectedLeft] = useState([]);
  const [selectedRight, setSelectedRight] = useState([]);

  const handleSelectLeft = (id) => {
    setSelectedLeft((prevItems) => {
      return prevItems.includes(id)
        ? prevItems.filter((item) => {
            return item !== id;
          })
        : [...prevItems, id];
    });
  };
  const handleSelectRight = (id) => {
    setSelectedRight((prevItems) => {
      return prevItems.includes(id)
        ? prevItems.filter((item) => {
            return item !== id;
          })
        : [...prevItems, id];
    });
  };
  const transferToLeft = () => {
    const newRightItems = rightItems.filter((items) => {
      return !selectedRight.includes(items.id);
    });
    const newLeftItems = [
      ...leftItems,
      rightItems.filter((items) => {
        return selectedRight.includes(items.id);
      }),
    ];
    setRightItems(newRightItems);
    setLeftItems(newLeftItems);
    setSelectedRight([]);
  };
  const transferToRight = () => {
    const newLeftItems = leftItems.filter((item) => {
      return !selectedLeft.includes(item.id);
    });
    const newRightItems = [
      ...rightItems,
      leftItems.filter((item) => {
        return selectedLeft.includes(item.id);
      }),
    ];
    setLeftItems(newLeftItems);
    setRightItems(newRightItems);
    setSelectedLeft([]);
  };

  return (
    <div>
      <Container
        items={leftItems}
        selectedItems={selectedLeft}
        onSelect={handleSelectLeft}
      />
      <Controls
        transferToRight={transferToRight}
        transferToLeft={transferToLeft}
        disableLeft={!selectedLeft.length}
        disableRight={!selectedRight.length}
      />
      <Container
        items={rightItems}
        selectedItems={selectedRight}
        onSelect={handleSelectRight}
      />
    </div>
  );
}

export default TransferList;
