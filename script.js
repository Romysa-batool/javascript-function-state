// Global State
let cart = [];
let totalPrice = 0;

// Function Declaration
function addToCart(courseName, price) {
    cart.push(courseName);
    totalPrice += price;
    updateUI();
}

// Arrow Function
const updateUI = () => {
    document.getElementById("cart-count").innerText = cart.length;
    document.getElementById("total").innerText = totalPrice;
};

// Local State
function showMessage() {
    let message = "Course Added!";
    alert(message);
}

// Function State (Closure)
function counter() {
    let count = 0;
    return function () {
        count++;
        console.log("Button clicked:", count);
    };
}

const clickCounter = counter();