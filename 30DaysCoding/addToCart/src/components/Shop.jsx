import React from "react";
import { products } from "../productsList";
import Card from "./Card";

function Shop({handleClick}) {
  return (
    <section>
      {products.map((product) => {
        return (
          <Card item={product} key={product.id} handleClick={handleClick} />
        );
      })}
    </section>
  );
}

export default Shop;
