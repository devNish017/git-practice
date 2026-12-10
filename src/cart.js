
const cart = [];

function addToCart(product) {
    cart.push(product);
    console.log("Product added to cart");
}

function getCartItems() {
    return cart;
}

module.exports = { addToCart, getCartItems };
