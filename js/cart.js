"use strict";

// Shopping cart

function addToCart(id) {
  const product = productById(id);
  if (!product) return;

  const existing = cart.find(item => item.id === id);
  const quantity = existing?.qty || 0;

  if (quantity >= availableStock(product)) {
    alert("Not enough stock available.");
    return;
  }

  if (existing) existing.qty++;
  else cart.push({id,qty:1});

  save();
  updateCartButton();
  renderProducts();
}

function updateCartButton() {
  const count = cart.reduce((sum,item) => sum + item.qty, 0);
  $("cartBtn").textContent = `🛒 Cart (${count})`;
}

function renderCart() {
  if (!cart.length) {
    $("clines").innerHTML = "<p>Your cart is empty.</p>";
  } else {
    $("clines").innerHTML = cart.map(item => {
      const product = productById(item.id);
      if (!product) return "";

      return `
        <div class="row">
          <div>
            <b>${escapeHTML(product.name)}</b>
            <div class="note">${money(product.price)} each</div>
          </div>
          <div class="q" style="display:flex;align-items:center;gap:7px">
            <button data-minus="${item.id}">−</button>
            <span>${item.qty}</span>
            <button data-plus="${item.id}">+</button>
            <button data-remove="${item.id}">×</button>
          </div>
        </div>
      `;
    }).join("");
  }

  $("sub").textContent = money(cartTotal());
  $("co").disabled = cart.length === 0;
}

$("cartBtn").addEventListener("click", () => {
  renderCart();
  $("cartD").showModal();
});

$("cc").addEventListener("click", () => $("cartD").close());

$("clines").addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;

  const id = Number(
    button.dataset.plus ||
    button.dataset.minus ||
    button.dataset.remove
  );

  const item = cart.find(i => i.id === id);
  if (!item) return;

  if (button.hasAttribute("data-plus")) {
    const product = productById(id);

    if (item.qty >= availableStock(product)) {
      alert("Maximum available stock reached.");
      return;
    }
    item.qty++;
  }

  if (button.hasAttribute("data-minus")) item.qty--;

  if (button.hasAttribute("data-remove")) item.qty = 0;

  cart = cart.filter(i => i.qty > 0);

  save();
  renderCart();
  updateCartButton();
  renderProducts();
});
