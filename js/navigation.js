"use strict";

// Navigation

document.querySelectorAll(".tab").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(tab => {
      tab.classList.toggle("on", tab === button);
    });

    ["shop","orders","about"].forEach(view => {
      $("v-" + view).hidden = button.dataset.v !== view;
    });

    if (button.dataset.v === "orders") renderOrders();
  });
});
