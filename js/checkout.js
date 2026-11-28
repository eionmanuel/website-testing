"use strict";

// Checkout

$("co").addEventListener("click", () => {
  if (!student) {
    $("cartD").close();
    $("login").showModal();
    return;
  }

  if (!cart.length) return;

  for (const item of cart) {
    const product = productById(item.id);
    if (!product || item.qty > availableStock(product)) {
      alert("Some items are no longer available. Please update your cart.");
      return;
    }
  }

  checkout = {
    step:1,
    fulfillment:"Pickup",
    address:"",
    payment:"GCash",
    total:cartTotal()
  };

  $("cartD").close();
  renderCheckout();
  $("chk").showModal();
});

function checkoutSteps(step) {
  return `
    <div class="steps">
      ${[1,2,3].map(n =>
        `<div class="st ${n <= step ? "d" : ""}"></div>`
      ).join("")}
    </div>
    <p class="note">Step ${step} of 3</p>
  `;
}

function renderCheckout() {
  if (!checkout) return;

  if (checkout.step === 1) renderFulfillment();
  if (checkout.step === 2) renderPayment();
  if (checkout.step === 3) renderConfirmation();
}

function renderFulfillment() {
  $("chkb").innerHTML = `
    <h2>Checkout</h2>
    ${checkoutSteps(1)}
    <h3>Delivery or Pickup</h3>

    <label class="opt">
      <input type="radio" name="fulfillment" value="Pickup"
        ${checkout.fulfillment === "Pickup" ? "checked" : ""}>
      Pickup at Campus
    </label>

    <label class="opt" style="margin-top:8px">
      <input type="radio" name="fulfillment" value="Delivery"
        ${checkout.fulfillment === "Delivery" ? "checked" : ""}>
      Local Delivery
    </label>

    <div id="deliveryFields" class="f" style="margin-top:12px"
      ${checkout.fulfillment === "Pickup" ? "hidden" : ""}>
      <label>Delivery Address
        <input id="deliveryAddress" placeholder="Enter delivery address"
          value="${escapeHTML(checkout.address)}">
      </label>
    </div>

    <div class="row">
      <b>Order Total</b>
      <b>${money(checkout.total)}</b>
    </div>

    <div class="pay-actions">
      <button class="btn g" id="cancelCheckout">Cancel</button>
      <button class="btn" id="nextCheckout">Continue</button>
    </div>
  `;

  document.querySelectorAll('input[name="fulfillment"]').forEach(radio => {
    radio.addEventListener("change", () => {
      checkout.fulfillment = radio.value;
      $("deliveryFields").hidden = radio.value !== "Delivery";
    });
  });

  $("cancelCheckout").onclick = () => $("chk").close();

  $("nextCheckout").onclick = () => {
    if (checkout.fulfillment === "Delivery") {
      checkout.address = $("deliveryAddress").value.trim();

      if (!checkout.address) {
        alert("Please enter your delivery address.");
        return;
      }
    }

    checkout.step = 2;
    renderCheckout();
  };
}
