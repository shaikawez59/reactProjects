import React from "react";
// main.jsx or App.jsx
import "@fortawesome/fontawesome-free/css/all.min.css";
import "../styles/Navbar.css";

function Navbar({ length,setShow }) {
  return (
    <nav>
      <div className="navBox">
        <span
          onClick={() => {
            setShow(true);
          }}
          className="myShop"
        >
          DxO shop
        </span>
        <div className="cart">
          <span onClick={() => { setShow(false) }}>
            <i class="fa-solid fa-cart-shopping"></i>
          </span>
          <span>{length}</span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
