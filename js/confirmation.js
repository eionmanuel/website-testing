"use strict";

// Confirmation

function renderConfirmation() {
  const order = checkout.order;

  $("chkb").innerHTML = `
    <div class="pay-success">
      <div class="pay-success-icon">✓</div>
      <h2>Demo Payment Successful!</h2>
      <p>Your simulated payment was completed.</p>
    </div>

    ${checkoutSteps(3)}

    <div class="pay-receipt">
      <h3>UNeeds Demo Receipt</h3>

      <div class="row">
        <span>Order Number</span>
        <b>${escapeHTML(order.id)}</b>
      </div>

      <div class="row">
        <span>Payment Method</span>
        <b>${escapeHTML(order.payment)}</b>
      </div>

      <div class="row">
        <span>Amount Paid</span>
        <b>${money(order.total)}</b>
      </div>

      <div class="row">
        <span>Payment Status</span>
        <span class="ok">Paid (Demo)</span>
      </div>

      <div class="row">
        <span>Order Status</span>
        <b>${escapeHTML(order.status)}</b>
      </div>

      <div class="row">
        <span>Date</span>
        <small>${escapeHTML(order.date)}</small>
      </div>

      <p class="pay-demo">
        DEMO RECEIPT — NOT VALID PROOF OF PAYMENT
      </p>
    </div>

    <button class="btn" id="finishCheckout"
      style="width:100%">View My Orders</button>
  `;

  $("finishCheckout").onclick = () => {
    $("chk").close();
    document.querySelector('[data-v="orders"]').click();
  };
}
