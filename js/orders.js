"use strict";

// My Orders

function renderOrders() {
  const myOrders = student
    ? orders.filter(order => order.student === student.number)
    : [];

  if (!myOrders.length) {
    $("olist").innerHTML = `
      <div class="box">
        <p>You have no orders yet.</p>
      </div>
    `;
    return;
  }

  $("olist").innerHTML = myOrders.map(order => `
    <div class="box">
      <div class="row">
        <b>${escapeHTML(order.id)}</b>
        <span class="ok">${escapeHTML(order.paymentStatus)}</span>
      </div>

      <p class="note">${escapeHTML(order.date)}</p>

      ${order.items.map(item => `
        <div class="row">
          <span>${escapeHTML(item.name)} × ${item.qty}</span>
          <span>${money(item.price * item.qty)}</span>
        </div>
      `).join("")}

      <div class="row">
        <b>Total</b>
        <b>${money(order.total)}</b>
      </div>

      <p><b>Payment:</b> ${escapeHTML(order.payment)}</p>
      <p><b>Fulfillment:</b> ${escapeHTML(order.fulfillment)}</p>
      <p><b>Order Status:</b> ${escapeHTML(order.status)}</p>
      <p class="note">Simulated transaction only.</p>
    </div>
  `).join("");
}
