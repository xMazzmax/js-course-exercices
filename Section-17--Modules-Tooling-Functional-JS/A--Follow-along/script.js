// Importing Module

//////////////////////////////////////////////////////////////////////
// #region 284. Exporting and Importing ES6 Modules
/////////////////////////////////
// // // Named import
// // import { addToCart, totalPrice as price, tq } from "./shoppingCart.js";
// // addToCart("coconut", 3);
// // console.log(price);
// // console.log(tq);

// // console.log("importing module");

// // Named import
// import * as ShoppingCart from "./shoppingCart.js";

// ShoppingCart.addToCart("watermelon", 2);
// ShoppingCart.applyDiscountPercentage(10);
// console.log(ShoppingCart.totalPrice);
// console.log(ShoppingCart.tq);

// // Default import
// import cartFunction from "./shoppingCart.js";

// cartFunction("pineapple", 1);
// #endregions
//////////////////////////////////////////////////////////////////////

//////////////////////////////////////////////////////////////////////
// #region 286. The Module Pattern
/////////////////////////////////
const ShoppingCart = (function () {
  const cart = [];
  let totalItems = 0;

  // private, never exposed
  const shippingCost = 10;

  const addToCart = function (product, quantity) {
    cart.push({ product, quantity });
    totalItems += quantity;
  };

  // closure, reads at call time
  const getTotalItems = () => totalItems;

  // free shipping from 5 items on
  const getShipping = () => (totalItems >= 5 ? 0 : shippingCost);

  return { cart, totalItems, addToCart, getTotalItems, getShipping };
})();

ShoppingCart.addToCart("bread", 2);
ShoppingCart.addToCart("milk", 1);

// mutation visible
console.log(ShoppingCart.cart); // [{bread, 2}, {milk, 1}] ✅

// snapshot, never updated
console.log(ShoppingCart.totalItems); // 0 ❌

// live value
console.log(ShoppingCart.getTotalItems()); // 3 ✅

// private data used, not exposed
console.log(ShoppingCart.getShipping()); // 10 ✅

// stays private
console.log(ShoppingCart.shippingCost); // undefined ❌
// #endregions
//////////////////////////////////////////////////////////////////////
