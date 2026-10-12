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
// const ShoppingCart = (function () {
//   const cart = [];
//   let totalItems = 0;

//   // private, never exposed
//   const shippingCost = 10;

//   const addToCart = function (product, quantity) {
//     cart.push({ product, quantity });
//     totalItems += quantity;
//   };

//   // closure, reads at call time
//   const getTotalItems = () => totalItems;

//   // free shipping from 5 items on
//   const getShipping = () => (totalItems >= 5 ? 0 : shippingCost);

//   return { cart, totalItems, addToCart, getTotalItems, getShipping };
// })();

// ShoppingCart.addToCart("bread", 2);
// ShoppingCart.addToCart("milk", 1);

// // mutation visible
// console.log(ShoppingCart.cart); // [{bread, 2}, {milk, 1}] ✅

// // snapshot, never updated
// console.log(ShoppingCart.totalItems); // 0 ❌

// // live value
// console.log(ShoppingCart.getTotalItems()); // 3 ✅

// // private data used, not exposed
// console.log(ShoppingCart.getShipping()); // 10 ✅

// // stays private
// console.log(ShoppingCart.shippingCost); // undefined ❌
// #endregions
//////////////////////////////////////////////////////////////////////

//////////////////////////////////////////////////////////////////////
// #region 289. Introduction to npm
/////////////////////////////////
import cloneDeep from "/node_modules/lodash-es/cloneDeep.js";

const state = {
  cart: [
    { product: "pizza", quantity: 2 },
    { product: "coke", quantity: 1 },
  ],
  user: { isLoggedIn: true },
};

const stateClone = Object.assign({}, state);
const stateCloneDeep = cloneDeep(state);

// true
console.log(`state.user.isLoggedIn: ${state.user.isLoggedIn}`);
// true
console.log(`stateClone.user.isLoggedIn: ${stateClone.user.isLoggedIn}`);
// true
console.log(
  `stateCloneDeep.user.isLoggedIn: ${stateCloneDeep.user.isLoggedIn}`,
);

// set the nested object of the state object to false
state.user.isLoggedIn = false;

// false
console.log(`state.user.isLoggedIn: ${state.user.isLoggedIn}`);
// false (the nested object is also affected because the shallow copy keeps the same reference)
console.log(`stateClone.user.isLoggedIn: ${stateClone.user.isLoggedIn}`);
// true (the nested object is not affected, because the deep copy creates its own reference)
console.log(
  `stateCloneDeep.user.isLoggedIn: ${stateCloneDeep.user.isLoggedIn}`,
);
// #endregions
//////////////////////////////////////////////////////////////////////
