"use strict";

// Product categories

function initializeCategories() {
  const categories = [...new Set(products.map(p => p.category))];

  $("cat").innerHTML =
    '<option value="">All categories</option>' +
    categories.map(category =>
      `<option value="${escapeHTML(category)}">${escapeHTML(category)}</option>`
    ).join("");
}

function renderChips() {
  const options = ["All", ...departments];

  $("chips").innerHTML = options.map(dept => `
    <button class="chip ${activeDept === dept ? "on" : ""}"
      data-dept="${escapeHTML(dept)}">
      ${escapeHTML(dept)}
    </button>
  `).join("");
}

$("chips").addEventListener("click", event => {
  const button = event.target.closest("[data-dept]");
  if (!button) return;

  activeDept = button.dataset.dept;
  renderChips();
  renderProducts();
});

$("q").addEventListener("input", renderProducts);
$("cat").addEventListener("change", renderProducts);

function renderProducts() {
  const query = $("q").value.toLowerCase().trim();
  const category = $("cat").value;

  const filtered = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(query);
    const matchesCategory = !category || product.category === category;
    const matchesDept = activeDept === "All" ||
      product.dept === "All" || product.dept === activeDept;

    return matchesSearch && matchesCategory && matchesDept;
  });

  if (!filtered.length) {
    $("grid").innerHTML = '<div class="box">No products found.</div>';
    return;
  }

  $("grid").innerHTML = filtered.map(product => {
    const stock = availableStock(product);
    const canAdd = stock > reservedQuantity(product.id);

    return `
      <div class="card">
        <div class="em">${product.icon}</div>
        <b>${escapeHTML(product.name)}</b>
        <span class="tag">${escapeHTML(product.category)}</span>
        <span class="tag">${escapeHTML(product.dept)}</span>
        <span class="pr">${money(product.price)}</span>
        <span class="note">${stock} available</span>
        <button class="btn" data-add="${product.id}"
          ${canAdd ? "" : "disabled"}>
          ${canAdd ? "Add to Cart" : "Unavailable"}
        </button>
      </div>
    `;
  }).join("");
}

$("grid").addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (button) addToCart(Number(button.dataset.add));
});
