
// Application ka initial version

const appName = "ShopEasy";
const version = "1.0.0";
const { addToCart, getCartItems } = require("./cart");

function startApp() {
    console.log(`${appName} started`);
}

startApp();




// Add product to shopping cart
addToCart({
    id: 101,
    name: "Laptop",
    price: 50000
});

console.log(getCartItems());