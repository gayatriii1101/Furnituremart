const API = "http://localhost:8080/api";

async function registerUser() {
  const user = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    password: document.getElementById("password").value
  };

  try {
    const response = await fetch(`${API}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(user)
    });

    const data = await response.json();
    alert("Registration successful!");
    window.location.href = "login.html";
  } catch (error) {
    console.error("Register error:", error);
  }
}

async function loginUser() {
  const user = {
    email: document.getElementById("email").value,
    password: document.getElementById("password").value
  };

  try {
    const response = await fetch(`${API}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(user)
    });

    const data = await response.text();

    if (data.includes("Invalid")) {
      alert("Invalid email or password");
    } else {
      alert("Login successful!");
      window.location.href = "../index.html";
    }
  } catch (error) {
    console.error("Login error:", error);
  }
}