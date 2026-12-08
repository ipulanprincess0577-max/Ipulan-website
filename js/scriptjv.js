
// GET HTML ELEMENTS
var product = document.getElementById("product");
var quantity = document.getElementById("quantity");
var total = document.getElementById("total");

var addToCart = document.getElementById("addToCart");
var cartItems = document.getElementById("cartItems");
var cartTotal = document.getElementById("cartTotal");
var cartMessage = document.getElementById("cartMessage");

var cart = [];


// COMPUTE PRODUCT PRICE
function calculateTotal() {
    var price = Number(product.options[product.selectedIndex].getAttribute("data-price"));
    var qty = Number(quantity.value);

    total.textContent = price * qty;
}

product.addEventListener("change", calculateTotal);
quantity.addEventListener("input", calculateTotal);


// ADD PRODUCT TO CART
addToCart.addEventListener("click", function() {

    var name = product.value;
    var price = Number(product.options[product.selectedIndex].getAttribute("data-price"));
    var qty = Number(quantity.value);

    if (name == "" || qty < 1) {
        cartMessage.textContent = "Please select a product and quantity.";
    } else {
        cart.push({name: name, price: price, quantity: qty});

        displayCart();
        cartMessage.textContent = "Product added to cart!";
    }
});


// DISPLAY CART
function displayCart() {
    var sum = 0;
    cartItems.innerHTML = "";

    for (var i = 0; i < cart.length; i++) {
        var subtotal = cart[i].price * cart[i].quantity;
        sum = sum + subtotal;

        cartItems.innerHTML += "<p>" +
            cart[i].name + " - Quantity: " +
            cart[i].quantity + " - ₱" + subtotal + "</p>";
    }

    cartTotal.textContent = "Cart Total: ₱" + sum;
}


// PLACE ORDER
document.getElementById("orderForm").addEventListener("submit", function(event) {

    event.preventDefault();

    var name = document.getElementById("customer").value;
    var address = document.getElementById("address").value;
    var sum = 0;

    for (var i = 0; i < cart.length; i++) {
        sum = sum + (cart[i].price * cart[i].quantity);
    }

    if (cart.length == 0) {
        document.getElementById("confirmation").textContent =
            "Your cart is empty. Please add a product first.";
    } else {
        document.getElementById("confirmation").textContent =
            "Thank you, " + name +
            "! Your order has been recorded. Total: ₱" +
            sum + ". Delivery address: " + address;
    }

});
