document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  updateCartBadge();
  setupRevealAnimations();
  initPageSpecificLogic();
});

async function fetchProducts() {
  const res = await fetch("../src/data/products.json");
  return res.json();
}

function initPageSpecificLogic() {
  const page = document.body.dataset.page;

  if (page === "home") {
    initHomePage();
  } else if (page === "products") {
    initProductsPage();
  } else if (page === "cart") {
    renderCartPage();
  } else if (page === "checkout") {
    initCheckoutPage();
  }
}

async function initHomePage() {
  const grid = document.getElementById("featured-grid");
  if (!grid) return;

  const products = await fetchProducts();
  const featured = products.slice(0, 3);

  featured.forEach((product) => {
    grid.appendChild(createProductCard(product));
  });

  document.querySelectorAll("[data-quick-add]").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      const id = Number(e.currentTarget.dataset.quickAdd);
      const prods = await fetchProducts();
      const product = prods.find((p) => p.id === id);
      if (!product) return;
      addToCart(product, 1);
      updateCartBadge();
      showToast(`${product.name} added to cart`);
    });
  });
}

async function initProductsPage() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  const searchInput = document.getElementById("search-input");
  const categoryFilter = document.getElementById("category-filter");
  const sortSelect = document.getElementById("sort-select");

  let products = await fetchProducts();
  let filtered = [...products];

  // Populate categories
  const categories = Array.from(new Set(products.map((p) => p.category)));
  categories.forEach((cat) => {
    const opt = document.createElement("option");
    opt.value = cat;
    opt.textContent = cat;
    categoryFilter.appendChild(opt);
  });

  function applyFilters() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const cat = categoryFilter.value;
    const sort = sortSelect.value;

    filtered = products.filter((p) => {
      const matchSearch =
        p.name.toLowerCase().includes(searchTerm) ||
        p.description.toLowerCase().includes(searchTerm);
      const matchCat = cat === "all" || p.category === cat;
      return matchSearch && matchCat;
    });

    if (sort === "price-asc") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sort === "price-desc") {
      filtered.sort((a, b) => b.price - a.price);
    }

    renderGrid();
  }

  function renderGrid() {
    grid.innerHTML = "";
    if (!filtered.length) {
      grid.innerHTML =
        '<p class="empty-text">No products match your filters.</p>';
      return;
    }
    filtered.forEach((p) => grid.appendChild(createProductCard(p)));
  }

  searchInput.addEventListener("input", applyFilters);
  categoryFilter.addEventListener("change", applyFilters);
  sortSelect.addEventListener("change", applyFilters);

  applyFilters();
}

function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";

  card.innerHTML = `
    <div class="product-image-wrap">
      <img src="${product.image}" alt="${product.name}" />
      ${
        product.badge
          ? `<span class="product-badge">${product.badge}</span>`
          : ""
      }
    </div>
    <div class="product-info">
      <h3>${product.name}</h3>
      <p class="product-category">${product.category}</p>
      <p class="product-desc">${product.description}</p>
      <div class="product-bottom">
        <span class="product-price">₹${product.price}</span>
        <button class="btn secondary btn-add" data-id="${product.id}">
          Add to Cart
        </button>
      </div>
    </div>
  `;

  card
    .querySelector(".btn-add")
    .addEventListener("click", async (e) => {
      const id = Number(e.currentTarget.dataset.id);
      const products = await fetchProducts();
      const product = products.find((p) => p.id === id);
      if (!product) return;
      addToCart(product, 1);
      updateCartBadge();
      showToast(`${product.name} added to cart`);
    });

  return card;
}

// CART PAGE RENDER (also reused for badge updates)
function renderCartPage() {
  const list = document.getElementById("cart-list");
  const empty = document.getElementById("cart-empty");
  if (!list || !empty) return;

  const { cart, items, subtotal, shipping, total } = getCartTotals();

  if (!cart.length) {
    empty.classList.remove("hidden");
    list.innerHTML = "";
  } else {
    empty.classList.add("hidden");
    list.innerHTML = "";
    cart.forEach((item) => {
      const row = document.createElement("div");
      row.className = "cart-item";

      row.innerHTML = `
        <div class="cart-item-main">
          <img src="${item.image}" alt="${item.name}" class="cart-item-image" />
          <div>
            <h4>${item.name}</h4>
            <p class="cart-item-meta">${item.category}</p>
            <button class="btn text btn-remove" data-id="${item.id}">
              Remove
            </button>
          </div>
        </div>
        <div class="cart-item-side">
          <div class="qty-control">
            <button class="qty-btn" data-action="dec" data-id="${item.id}">-</button>
            <input class="qty-input" type="number" min="1" value="${item.qty}" data-id="${item.id}" />
            <button class="qty-btn" data-action="inc" data-id="${item.id}">+</button>
          </div>
          <p class="cart-item-price">₹${item.price * item.qty}</p>
        </div>
      `;

      list.appendChild(row);
    });
  }

  const summaryItems = document.getElementById("summary-items");
  const summarySubtotal = document.getElementById("summary-subtotal");
  const summaryShipping = document.getElementById("summary-shipping");
  const summaryTotal = document.getElementById("summary-total");

  if (summaryItems) summaryItems.textContent = items;
  if (summarySubtotal) summarySubtotal.textContent = `₹${subtotal}`;
  if (summaryShipping) summaryShipping.textContent = `₹${shipping}`;
  if (summaryTotal) summaryTotal.textContent = `₹${total}`;
}

// For checkout: show summary + fake order success
function initCheckoutPage() {
  const list = document.getElementById("checkout-summary-list");
  const totalEl = document.getElementById("checkout-total");
  const form = document.getElementById("checkout-form");

  const { cart, total } = getCartTotals();

  if (list) {
    if (!cart.length) {
      list.innerHTML = `<p class="empty-text">Your cart is empty. <a href="product.html">Shop products</a></p>`;
    } else {
      cart.forEach((item) => {
        const row = document.createElement("div");
        row.className = "summary-row";
        row.innerHTML = `
          <span>${item.name} × ${item.qty}</span>
          <span>₹${item.price * item.qty}</span>
        `;
        list.appendChild(row);
      });
    }
  }
  if (totalEl) totalEl.textContent = `₹${total}`;

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!cart.length) {
        showToast("Your cart is empty!");
        return;
      }
      showToast("Order placed successfully! 🎉");
      clearCart();
      updateCartBadge();
      form.reset();
    });
  }
}
