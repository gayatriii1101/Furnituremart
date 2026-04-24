const API = "http://localhost:8080/api";

document.addEventListener("DOMContentLoaded", loadAdminProducts);

async function addProduct() {
  const product = {
    name: document.getElementById("name").value,
    category: document.getElementById("category").value,
    description: document.getElementById("description").value,
    price: Number(document.getElementById("price").value),
    imageUrl: document.getElementById("imageUrl").value,
    stock: Number(document.getElementById("stock").value)
  };

  try {
    await fetch(`${API}/products`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(product)
    });

    alert("Product added successfully!");
    loadAdminProducts();
  } catch (error) {
    console.error("Add product error:", error);
  }
}

async function loadAdminProducts() {
  const response = await fetch(`${API}/products`);
  const products = await response.json();

  const container = document.getElementById("adminProducts");
  container.innerHTML = "";

  products.forEach(product => {
    container.innerHTML += `
      <div class="product-card">
        <img src="${product.imageUrl}" alt="${product.name}">
        <div class="product-info">
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <div class="price">₹${product.price}</div>
          <button onclick="deleteProduct(${product.id})">Delete</button>
        </div>
      </div>
    `;
  });
}

async function deleteProduct(id) {
  await fetch(`${API}/products/${id}`, {
    method: "DELETE"
  });

  alert("Product deleted");
  loadAdminProducts();
}