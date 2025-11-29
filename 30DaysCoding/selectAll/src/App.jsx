import { useState } from "react";
import "./App.css";
import CheckedBox from "./components/CheckedBox";

function App() {
  const listItems = [
    {
      id: 1,
      name: "item1",
      checked: false,
    },
    {
      id: 2,
      name: "item2",
      checked: false,
    },
    {
      id: 3,
      name: "item3",
      checked: false,
    },
  ];

  const [itemList, setItemList] = useState(listItems);

  const handleSelect = (value) => {
    setItemList((prevItems) => {
      return prevItems.map((item) => {
        return { ...item, checked: value };
      });
    });
  };
  const handleItem = (element, value) => {
    setItemList((prevItems) => {
      return prevItems.map((item) => {
        return item.id === element.id ? { ...item, checked: value } : item;
      });
    });
  };
  return (
    <>
      <main>
        <div className="container">
          <CheckedBox
            label="selectAll"
            checked={listItems.forEach((list) => {
              return list.checked;
            })}
            onChange={handleSelect}
          />
          {itemList.map((item) => {
            return (
              <CheckedBox
                key={item.id}
                label={item.name}
                checked={item.checked}
                onChange={(checked) => {
                  handleItem(item);
                }}
              />
            );
          })}
        </div>
      </main>
    </>
  );
}

export default App;
