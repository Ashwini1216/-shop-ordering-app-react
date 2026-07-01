import React, { Component } from "react";

import pizza from "../Images/pizza.jpg";
import burger from "../Images/burger.jpg";
import fries from "../Images/fries.jpg";
import sandwich from "../Images/sandwich.jpg";
import coffee from "../Images/coffee.jpg";
import juice from "../Images/juice.jpg";

import "./Product.css";

const products = [
  {
    image: pizza,
    name: "Pizza",
    price: 299,
  },
  {
    image: burger,
    name: "Burger",
    price: 199,
  },
  {
    image: fries,
    name: "French Fries",
    price: 149,
  },
  {
    image: sandwich,
    name: "Sandwich",
    price: 179,
  },
  {
    image: coffee,
    name: "Coffee",
    price: 99,
  },
  {
    image: juice,
    name: "Fresh Juice",
    price: 129,
  },
];

export default class Product extends Component {
  state = {
    cart: [],
    total: 0,
  };

  add = (product) => {
    this.setState((state) => ({
      cart: [...state.cart, product.name],
      total: state.total + product.price,
    }));
  };

  remove = (product) => {
    this.setState((state) => {
      const cart = [...state.cart];
      const index = cart.indexOf(product.name);

      if (index >= 0) {
        cart.splice(index, 1);

        return {
          cart,
          total: state.total - product.price,
        };
      }

      return state;
    });
  };

  render() {
    return (
      <div className="shop">

        <div className="top">
          <h2>🛒 Shopping Cart</h2>
          <h3>Total Items : {this.state.cart.length}</h3>
          <h3>Total Amount : ₹{this.state.total}</h3>
        </div>

        <div className="products">

          {products.map((product) => (
            <div className="card" key={product.name}>

              <img
                src={product.image}
                alt={product.name}
                className="foodImage"
              />

              <h2>{product.name}</h2>

              <h3>₹ {product.price}</h3>

              <button onClick={() => this.add(product)}>
                Add
              </button>

              <button onClick={() => this.remove(product)}>
                Remove
              </button>

            </div>
          ))}

        </div>
      </div>
    );
  }
}