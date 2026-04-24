const API = "http://localhost:8080/api";
const USER_ID = 1;

document.addEventListener("DOMContentLoaded", loadCart);

async function loadCart() {
  try {
    const response = await fetch(`${API}/cart/${USER_ID}`);
    const cartItems = await response.json();

    const container = document.getElementById("cartContainer");
    const totalSpan = document.getElementById("totalAmount");

    container.innerHTML = "";
    let total = 0;

    if (cartItems.length === 0) {
      container.innerHTML = "<p>Your cart is empty.</p>";
      totalSpan.innerText = "0";
      return;
    }

    cartItems.forEach(item => {
      total += item.price * item.quantity;

      container.innerHTML += `
        <div class="cart-item">
          <div>
            <h3>${item.productName}</h3>
            <p>Price: ₹${item.price}</p>
            <p>Quantity: ${item.quantity}</p>
          </div>
          <button class="delete-btn" onclick="removeItem(${item.id})">Remove</button>
        </div>
      `;
    });

    totalSpan.innerText = total;
  } catch (error) {
    console.error("Cart loading error:", error);
  }
}

async function removeItem(id) {
  try {
    await fetch(`${API}/cart/${id}`, {
      method: "DELETE"
    });

    alert("Item removed");
    loadCart();
  } catch (error) {
    console.error("Remove error:", error);
  }
}

async function placeOrder() {
  try {
    const response = await fetch(`${API}/orders/place/${USER_ID}`, {
      method: "POST"
    });

    const message = await response.text();
    alert(message);
    loadCart();
  } catch (error) {
    console.error("Order error:", error);
  }
}