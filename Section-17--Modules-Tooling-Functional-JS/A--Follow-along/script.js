// Importing Module

//////////////////////////////////////////////////////////////////////
// #region 284. Exporting and Importing ES6 Modules
/////////////////////////////////
// Named import
// import { addToCart, totalPrice as price, tq } from "./shoppingCart.js";
// addToCart("coconut", 3);
// console.log(price);
// console.log(tq);

console.log("importing module");

// Named import
import * as ShoppingCart from "./shoppingCart.js";

ShoppingCart.addToCart("watermelon", 2);
ShoppingCart.applyDiscountPercentage(10);
console.log(ShoppingCart.totalPrice);
console.log(ShoppingCart.tq);

// Default import
import cartFunction from "./shoppingCart.js";

cartFunction("pineapple", 1);
// #endregions
//////////////////////////////////////////////////////////////////////
