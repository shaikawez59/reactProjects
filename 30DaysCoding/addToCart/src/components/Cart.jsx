import React from "react";
import Card from "./Card";

function Cart({ cartItems }) {
  console.log(cartItems);

  return (
    <div>
      {cartItems.map((item) => {
        return <Card key={item.id} item={item} />;
      })}
    </div>
  );
}

export default Cart;
