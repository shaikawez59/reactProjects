import { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Shop from "./components/Shop";
import Cart from "./components/Cart";

function App() {
  const [cart, setCart] = useState([]);
  const [warning, setWarning] = useState(false);
  const [show,setShow]=useState(true);
  function handleClick(item) {
    let isPresent = false;
    cart.forEach((product) => {
      if (item.id === product.id) {
        isPresent = true;
      }
    });
    if (isPresent) {
      setWarning(true);
      setTimeout(() => {
        setWarning(false);
      }, 2000);
      return;
    }
    setCart([...cart, item]);
  }
  return (
    <>
      <Navbar length={cart.length} setShow={setShow} />
      {show?<Shop handleClick={handleClick} />:<Cart cartItems={cart}/>}
      
      {warning && <div>Item is already present</div>}
    </>
  );
}

export default App;
