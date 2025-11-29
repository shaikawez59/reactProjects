import React from "react";
import "../styles/Card.css";

function Card({ item, handleClick }) {
  const { img, title, author, price } = item;
  return (
    <section>
      <div className="card">
        <div className="image">
          <img src={img} alt="images" />
        </div>
        <div className="details">
          <p>{title}</p>
          <p>{author}</p>
          <p>Price: {price}rs</p>
          <button
            onClick={() => {
              handleClick(item);
            }}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
}

export default Card;
