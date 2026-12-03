
import React from "react";
import "./foodcard.css";

function FoodCard({ name, price, image, description, onAdd }) {
  return (
    <article className="food-card">
      <div className="food-image-container">
        <img src={image} alt={name} className="food-image" />
        <span className="food-tag">CHEF'S SPECIAL</span>
      </div>

      <div className="food-details">
        <h3>{name}</h3>
        <p>{description}</p>

        <div className="food-card-bottom">
          <span className="food-price">Rs. {price}</span>

          <button className="add-food-btn" onClick={onAdd}>
            + Add
          </button>
        </div>
      </div>
    </article>
  );
}

export default FoodCard;
