
import React, { useMemo, useState } from "react";
import Navbar from "../components/navbar.jsx";
import FoodCard from "../components/foodcard.jsx";
import "./menu.css";

function Menu() {
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const foods = [
    {
      id: 1,
      name: "Zinger Burger",
      price: 650,
      category: "Fast Food",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700",
      description: "Crispy chicken, fresh lettuce and special sauce.",
    },
    {
      id: 2,
      name: "Chicken Pizza",
      price: 1400,
      category: "Fast Food",
      image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=700",
      description: "Delicious pizza topped with chicken and cheese.",
    },
    {
      id: 3,
      name: "Chicken Biryani",
      price: 450,
      category: "Pakistani",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAGb4GlhonJ7KfUeJ_xEd2nEx9BJwmtQVeXysB-9weBg&s=10",
      description: "Traditional aromatic Pakistani chicken biryani.",
    },
    {
      id: 4,
      name: "Chicken Karahi",
      price: 1600,
      category: "Pakistani",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=700",
      description: "Traditional karahi prepared with fresh spices.",
    },
    {
      id: 5,
      name: "Beef Steak",
      price: 2200,
      category: "BBQ",
      image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=700",
      description: "Juicy grilled steak served with delicious sauce.",
    },
    {
      id: 6,
      name: "Chicken Tikka",
      price: 850,
      category: "BBQ",
      image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=700",
      description: "Smoky grilled chicken tikka with spices.",
    },
    {
      id: 7,
      name: "French Fries",
      price: 300,
      category: "Fast Food",
      image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=700",
      description: "Golden crispy fries with special seasoning.",
    },
    {
      id: 8,
      name: "Chocolate Cake",
      price: 550,
      category: "Desserts",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700",
      description: "Rich chocolate cake with creamy topping.",
    },
    {
      id: 9,
      name: "Fresh Juice",
      price: 250,
      category: "Drinks",
      image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=700",
      description: "Fresh and refreshing seasonal fruit juice.",
    },
    {
      id: 10,
      name: "Cold Coffee",
      price: 400,
      category: "Drinks",
      image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700",
      description: "Chilled creamy coffee for coffee lovers.",
    },
    {
      id: 11,
      name: "Chicken Sandwich",
      price: 550,
      category: "Fast Food",
      image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=700",
      description: "Fresh sandwich filled with seasoned chicken.",
    },
    {
      id: 12,
      name: "Gulab Jamun",
      price: 250,
      category: "Desserts",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgjBIW5lkP4V0D8qDBcRSEbp-rUIIa82BZhVl1hD6DQA&s=10",
      description: "Soft and sweet traditional dessert.",
    },
  ];

  const categories = [
    "All",
    "Pakistani",
    "BBQ",
    "Fast Food",
    "Desserts",
    "Drinks",
  ];

  // ADD FOOD TO CART
  const addToCart = (food) => {
    setCart((previousCart) => {
      const existing = previousCart.find(
        (item) => item.id === food.id
      );

      if (existing) {
        return previousCart.map((item) =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousCart, { ...food, quantity: 1 }];
    });
  };

  // INCREASE FOOD QUANTITY
  const increaseQuantity = (id) => {
    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // DECREASE FOOD QUANTITY
  const decreaseQuantity = (id) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // REMOVE FOOD
  const removeFromCart = (id) => {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== id)
    );
  };

  // CART TOTAL QUANTITY
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // CART TOTAL PRICE
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // SEARCH AND FILTER
  const filteredFoods = useMemo(() => {
    return foods.filter((food) => {
      const matchesCategory =
        category === "All" || food.category === category;

      const matchesSearch = food.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  // DEMO CHECKOUT
  const placeOrder = () => {
    if (cart.length === 0) return;

    alert(
      "Thank you for choosing Royal Feast! Your order has been prepared for submission."
    );
  };

  const goToCart = () => {
    document.getElementById("cart")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className="menu-page">
      <Navbar
        cartCount={cartCount}
        onCartClick={goToCart}
      />

      {/* HERO SECTION */}
      <section className="hero-section" id="home">
        <div className="hero-content">
          <span className="hero-label">WELCOME TO ROYAL FEAST</span>
          <h1>Good Food.<br /><span>Great Moments.</span></h1>
          <p>
            Experience delicious flavours, fresh ingredients
            and exceptional hospitality.
          </p>
          <a href="#food-menu" className="hero-button">
            EXPLORE OUR MENU
          </a>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="intro-section" id="about">
        <span className="gold-label">A TASTE OF EXCELLENCE</span>
        <h2>Welcome to Royal Feast</h2>
        <p>
          Discover a world of flavour with our carefully prepared
          dishes. From traditional Pakistani cuisine to modern
          favourites, every meal is made to delight you.
        </p>
      </section>

      {/* MENU SECTION */}
      <section className="menu-content" id="food-menu">
        <div className="section-heading">
          <span className="gold-label">OUR SPECIALITIES</span>
          <h2>Explore Our Menu</h2>
          <p>Freshly prepared food, made with love.</p>
        </div>

        {/* SEARCH */}
        <div className="menu-search">
          <input
            type="text"
            placeholder="Search your favourite food..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <span>⌕</span>
        </div>

        {/* CATEGORIES */}
        <div className="category-list">
          {categories.map((item) => (
            <button
              key={item}
              className={
                category === item
                  ? "category-btn active"
                  : "category-btn"
              }
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {/* FOOD CARDS */}
        <div className="food-grid">
          {filteredFoods.length > 0 ? (
            filteredFoods.map((food) => (
              <FoodCard
                key={food.id}
                name={food.name}
                price={food.price}
                image={food.image}
                description={food.description}
                onAdd={() => addToCart(food)}
              />
            ))
          ) : (
            <p className="no-food">
              No food found. Try another search.
            </p>
          )}
        </div>
      </section>

      {/* SHOPPING CART */}
      <section className="cart-section" id="cart">
        <div className="cart-box">
          <span className="gold-label">YOUR SELECTION</span>
          <h2>Shopping Cart ({cartCount})</h2>

          {cart.length === 0 ? (
            <p className="empty-cart">
              Your cart is empty. Add your favourite dishes!
            </p>
          ) : (
            <div className="cart-list">
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <div className="cart-item-info">
                    <h3>{item.name}</h3>
                    <p>Rs. {item.price} each</p>
                  </div>

                  <div className="quantity-controls">
                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      aria-label={`Decrease ${item.name}`}
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => increaseQuantity(item.id)}
                      aria-label={`Increase ${item.name}`}
                    >
                      +
                    </button>
                  </div>

                  <strong className="item-total">
                    Rs. {item.price * item.quantity}
                  </strong>

                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="cart-total">
            <span>Total Amount</span>
            <strong>Rs. {total.toLocaleString("en-PK")}</strong>
          </div>

          <button
            className="checkout-btn"
            disabled={cart.length === 0}
            onClick={placeOrder}
          >
            PROCEED TO CHECKOUT
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer" id="contact">
        <h2>ROYAL <span>FEAST</span></h2>
        <p>Exceptional food. Unforgettable experiences.</p>
        <p className="footer-copy">
          © 2026 Royal Feast Restaurant. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default Menu;
