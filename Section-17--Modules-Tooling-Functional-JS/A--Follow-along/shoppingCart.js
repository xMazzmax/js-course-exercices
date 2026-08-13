// Exporting Module

//////////////////////////////////////////////////////////////////////
// #region 284. Exporting and Importing ES6 Modules
/////////////////////////////////
console.log("Exporting Module");

const shippingCost = 10;
const cart = [];
let totalPrice = 333;
const totalQuantity = 10;

export const addToCart = function (product, quantity) {
  cart.push({ product, quantity });
  console.log(`${quantity} x ${product} added to the cart`);
};

export const applyDiscountPercentage = function (discountPercentage) {
  const discountedPrice = (totalPrice * discountPercentage) / 100;
  totalPrice -= discountedPrice;
};

// Named exports
export { totalPrice, totalQuantity as tq };

// Default export
// Just a value is exported, not a whole variable
export default function (product, quantity) {
  cart.push({ product, quantity });
  console.log(`${quantity} x ${product} added to the cart`);
}
// #endregions
//////////////////////////////////////////////////////////////////////
