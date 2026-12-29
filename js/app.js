import { products } from "./data.js";
import { initRouter } from "./router.js";

const app = document.getElementById("app");
const cartCount = document.getElementById("cart-count");

let cart = JSON.parse(localStorage.getItem("capstone_cart")) || [];

function saveCart() {
  localStorage.setItem("capstone_cart", JSON.stringify(cart));
  cartCount.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
}

window.addToCart = (id) => {
  const product = products.find((p) => p.id === id);
  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart();
  alert(`${product.name} added to cart!`);
};

window.removeFromCart = (id) => {
  cart = cart.filter((item) => item.id !== id);
  saveCart();
  renderCart();
};

function renderHome() {
  app.innerHTML = `
    <section class="hero">
      <h1>Modern E-Commerce Product Catalog</h1>
      <p>Fast, modular single-page application powered by client-side routing and optimized assets.</p>
      <a href="#products" class="btn btn-light">Explore Catalog</a>
    </section>
  `;
}

function renderProducts() {
  app.innerHTML = `
    <div class="controls">
      <input type="text" id="searchInput" placeholder="Search products..." />
      <select id="categoryFilter">
        <option value="All">All Categories</option>
        <option value="Electronics">Electronics</option>
        <option value="Accessories">Accessories</option>
        <option value="Lifestyle">Lifestyle</option>
      </select>
    </div>
    <div id="productGrid" class="grid"></div>
  `;

  const grid = document.getElementById("productGrid");
  const searchInput = document.getElementById("searchInput");
  const categoryFilter = document.getElementById("categoryFilter");

  function display(items) {
    grid.innerHTML = items.map((p) => `
      <article class="card">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
        <div class="card-body">
          <div>
            <span class="badge">${p.category}</span>
            <h3>${p.name}</h3>
            <p class="price">$${p.price.toFixed(2)}</p>
          </div>
          <div class="card-actions">
            <a href="#product/${p.id}" class="btn btn-outline">Details</a>
            <button class="btn" onclick="addToCart(${p.id})">Add to Cart</button>
          </div>
        </div>
      </article>
    `).join("");
  }

  function filterProducts() {
    const query = searchInput.value.toLowerCase();
    const cat = categoryFilter.value;
    const filtered = products.filter((p) =>
      p.name.toLowerCase().includes(query) && (cat === "All" || p.category === cat)
    );
    display(filtered);
  }

  searchInput.addEventListener("input", filterProducts);
  categoryFilter.addEventListener("change", filterProducts);
  display(products);
}

function renderProductDetail(id) {
  const product = products.find((p) => p.id === Number(id));
  if (!product) {
    app.innerHTML = `<p>Product not found. <a href="#products">Back to catalog</a></p>`;
    return;
  }

  app.innerHTML = `
    <a href="#products" class="btn btn-outline" style="margin-bottom:1rem;">&larr; Back to Catalog</a>
    <div class="detail-box">
      <img src="${product.image}" alt="${product.name}" />
      <div>
        <span class="badge">${product.category}</span>
        <h1 style="margin:0.5rem 0;">${product.name}</h1>
        <p class="price" style="font-size:1.5rem;">$${product.price.toFixed(2)}</p>
        <p style="color:#475569; margin:1rem 0; line-height:1.6;">${product.description}</p>
        <button class="btn" onclick="addToCart(${product.id})">Add to Cart</button>
      </div>
    </div>
  `;
}

function renderCart() {
  if (cart.length === 0) {
    app.innerHTML = `<h2>Your Cart is Empty</h2><p style="margin:1rem 0;">Browse the catalog to add items.</p><a href="#products" class="btn">Shop Now</a>`;
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  app.innerHTML = `
    <h2 style="margin-bottom:1rem;">Shopping Cart</h2>
    ${cart.map((item) => `
      <div class="cart-item">
        <div>
          <strong>${item.name}</strong>
          <p>$${item.price.toFixed(2)} x ${item.qty}</p>
        </div>
        <button class="btn btn-danger" onclick="removeFromCart(${item.id})">Remove</button>
      </div>
    `).join("")}
    <h3 style="margin-top:1.5rem;">Total: $${total.toFixed(2)}</h3>
  `;
}

function handleRoute(hash) {
  document.querySelectorAll("[data-link]").forEach((link) => {
    link.classList.toggle("active", hash.startsWith(link.getAttribute("href")));
  });

  if (hash.startsWith("#product/")) {
    const id = hash.split("/")[1];
    renderProductDetail(id);
  } else if (hash === "#products") {
    renderProducts();
  } else if (hash === "#cart") {
    renderCart();
  } else {
    renderHome();
  }
}

saveCart();
initRouter(handleRoute);
