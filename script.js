// JavaScript code for handling dynamic content

function addToCart(bookName, price) {
    // Add the book to the cart
    var cartItems = document.getElementById('cart-items');
    var newRow = cartItems.insertRow();
    var cell1 = newRow.insertCell(0);
    var cell2 = newRow.insertCell(1);
    cell1.innerHTML = bookName;
    cell2.innerHTML = '$' + price.toFixed(2);

    // Update the total price
    var totalPrice = parseFloat(document.getElementById('total-price').innerText);
    totalPrice += price;
    document.getElementById('total-price').innerText = totalPrice.toFixed(2);
}

// Add more JavaScript code for handling other functionalities as needed
