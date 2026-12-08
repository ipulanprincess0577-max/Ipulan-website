
// ========================================
// GET HTML ELEMENTS
// ========================================

var product = document.getElementById("product");
var quantity = document.getElementById("quantity");
var total = document.getElementById("total");

var addToCart = document.getElementById("addToCart");
var cartItems = document.getElementById("cartItems");
var cartTotal = document.getElementById("cartTotal");
var cartMessage = document.getElementById("cartMessage");

// Store added products in an array
var cart = [];


// ========================================
// COMPUTE PRODUCT PRICE
// ========================================

function calculateTotal() {
    var price = Number(
        product.options[product.selectedIndex].getAttribute("data-price")
    );

    var qty = Number(quantity.value);

    total.textContent = price * qty;
}

// Update total when product or quantity changes
product.addEventListener("change", calculateTotal);
quantity.addEventListener("input", calculateTotal);


// ========================================
// ADD PRODUCT TO CART
// ========================================

addToCart.addEventListener("click", function() {

    var name = product.value;

    var price = Number(
        product.options[product.selectedIndex].getAttribute("data-price")
    );

    var qty = Number(quantity.value);

    // Check if a product and valid quantity are selected
    if (name == "" || qty < 1) {
        cartMessage.textContent =
            "Please select a product and quantity.";

    } else {

        // Add the selected product to the cart
        cart.push({
            name: name,
            price: price,
            quantity: qty
        });

        displayCart();

        cartMessage.textContent = "Product added to cart!";
    }
});


// ========================================
// DISPLAY CART
// ========================================

function displayCart() {

    var sum = 0;

    // Clear previous cart display
    cartItems.innerHTML = "";

    // Display every product added to the cart
    for (var i = 0; i < cart.length; i++) {

        var subtotal = cart[i].price * cart[i].quantity;

        sum = sum + subtotal;

        cartItems.innerHTML +=
            "<p>" +
            cart[i].name +
            " - Quantity: " +
            cart[i].quantity +
            " - ₱" +
            subtotal +
            "</p>";
    }

    // Display the total price of all cart items
    cartTotal.textContent = "Cart Total: ₱" + sum;
}


// ========================================
// PLACE ORDER
// ========================================

document.getElementById("orderForm").addEventListener("submit", function(event) {

    // Prevent the page from refreshing
    event.preventDefault();

    var name = document.getElementById("customer").value;
    var address = document.getElementById("address").value;

    var sum = 0;

    // Calculate the total price of all products
    for (var i = 0; i < cart.length; i++) {

        sum = sum + (cart[i].price * cart[i].quantity);
    }

    // Check if the cart is empty
    if (cart.length == 0) {

        document.getElementById("confirmation").textContent =
            "Your cart is empty. Please add a product first.";

    } else {

        // Display order confirmation
        document.getElementById("confirmation").textContent =
            "Thank you, " + name +
            "! Your order has been recorded. Total: ₱" +
            sum + ". Delivery address: " + address;
    }

});
