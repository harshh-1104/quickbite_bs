(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    const cartItems = document.getElementById("cartItems");
    const emptyCart = document.getElementById("emptyCart");
    const placeOrderButton = document.getElementById("placeOrderButton");
    const orderForm = document.getElementById("orderForm");
    const orderModal = bootstrap.Modal.getOrCreateInstance(document.getElementById("orderModal"));
    const successModal = bootstrap.Modal.getOrCreateInstance(document.getElementById("successModal"));

    function formatPrice(value) {
      return "₹" + value.toLocaleString("en-IN");
    }

    function renderCart() {
      const cart = QuickBite.getCart();
      const isEmpty = cart.length === 0;
      cartItems.classList.toggle("d-none", isEmpty);
      emptyCart.classList.toggle("d-none", !isEmpty);
      placeOrderButton.disabled = isEmpty;

      cartItems.innerHTML = cart.map(function (item) {
        return '<article class="cart-item" data-id="' + item.id + '">' +
          '<img src="' + item.image + '" alt="' + item.name + '">' +
          '<div><h2 class="h6 mb-1">' + item.name + '</h2><span class="text-secondary small">' + formatPrice(item.price) + ' each</span></div>' +
          '<div class="quantity-cell"><div class="quantity-control"><button type="button" data-action="decrease" aria-label="Decrease ' + item.name + '"><i class="bi bi-dash"></i></button><span>' + item.quantity + '</span><button type="button" data-action="increase" aria-label="Increase ' + item.name + '"><i class="bi bi-plus"></i></button></div></div>' +
          '<strong class="item-total">' + formatPrice(item.price * item.quantity) + '</strong>' +
          '<div class="remove-cell"><button class="btn btn-sm btn-outline-danger" type="button" data-action="remove" aria-label="Remove ' + item.name + '"><i class="bi bi-trash"></i></button></div></article>';
      }).join("");

      const subtotal = cart.reduce(function (sum, item) { return sum + item.price * item.quantity; }, 0);
      const delivery = subtotal > 0 && subtotal < 499 ? 40 : 0;
      document.getElementById("subtotal").textContent = formatPrice(subtotal);
      document.getElementById("delivery").textContent = delivery === 0 && subtotal >= 499 ? "Free" : formatPrice(delivery);
      document.getElementById("finalTotal").textContent = formatPrice(subtotal + delivery);
      QuickBite.updateCartCount();
    }

    cartItems.addEventListener("click", function (event) {
      const button = event.target.closest("button[data-action]");
      if (!button) return;
      const id = Number(button.closest(".cart-item").dataset.id);
      let cart = QuickBite.getCart();
      const item = cart.find(function (currentItem) { return currentItem.id === id; });
      if (!item) return;
      if (button.dataset.action === "increase") item.quantity += 1;
      if (button.dataset.action === "decrease") item.quantity -= 1;
      if (button.dataset.action === "remove" || item.quantity < 1) {
        cart = cart.filter(function (currentItem) { return currentItem.id !== id; });
      }
      QuickBite.saveCart(cart);
      renderCart();
    });

    placeOrderButton.addEventListener("click", function () {
      if (QuickBite.getCart().length === 0) {
        QuickBite.showToast("Your cart is empty.");
        return;
      }
      orderModal.show();
    });

    orderForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!orderForm.checkValidity()) {
        orderForm.classList.add("was-validated");
        return;
      }
      QuickBite.saveCart([]);
      orderModal.hide();
      orderForm.reset();
      orderForm.classList.remove("was-validated");
      renderCart();
      document.getElementById("orderModal").addEventListener("hidden.bs.modal", function showSuccess() {
        successModal.show();
      }, { once: true });
    });

    renderCart();
  });
}());
