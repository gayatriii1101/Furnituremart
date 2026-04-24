const API = "http://localhost:8080/api";
const USER_ID = 1;

document.addEventListener("DOMContentLoaded", loadProducts);

async function loadProducts() {
  try {
    const response = await fetch(`${API}/products`);
    const products = await response.json();
    displayProducts(products);
  } catch (error) {
    console.error("Error loading products:", error);
  }
}

function displayProducts(products) {
  const container = document.getElementById("productContainer");
  container.innerHTML = "";

  if (products.length === 0) {
    container.innerHTML = "<p>No products found.</p>";
    return;
  }

  products.forEach(product => {
    container.innerHTML += `
      <div class="product-card">
        <img src="${product.imageUrl}" alt="${product.name}">
        <div class="product-info">
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <div class="price">₹${product.price}</div>
          <p>Category: ${product.category}</p>
          <p>Stock: ${product.stock}</p>
          <button onclick="addToCart(${product.id}, '${product.name}', ${product.price})">
            Add to Cart
          </button>
        </div>
      </div>
    `;
  });
}

async function searchProducts() {
  const searchValue = document.getElementById("searchInput").value.trim();

  if (searchValue === "") {
    loadProducts();
    return;
  }

  try {
    const response = await fetch(`${API}/products/search/${searchValue}`);
    const products = await response.json();
    displayProducts(products);
  } catch (error) {
    console.error("Search error:", error);
  }
}

async function addToCart(productId, productName, price) {
  const cartItem = {
    userId: USER_ID,
    productId: productId,
    productName: productName,
    price: price,
    quantity: 1
  };

  try {
    await fetch(`${API}/cart/add`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(cartItem)
    });

    alert("Product added to cart!");
  } catch (error) {
    console.error("Cart error:", error);
  }
}