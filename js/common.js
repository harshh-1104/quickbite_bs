(function () {
  "use strict";

  const CART_KEY = "quickBiteCart";

  function getCart() {
    try {
      const savedCart = JSON.parse(localStorage.getItem(CART_KEY));
      return Array.isArray(savedCart) ? savedCart : [];
    } catch (error) {
      localStorage.removeItem(CART_KEY);
      return [];
    }
  }

  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartCount();
  }

  function updateCartCount() {
    const cartCount = document.getElementById("cartCount");
    if (!cartCount) return;

    const totalItems = getCart().reduce(function (total, item) {
      return total + (Number(item.quantity) || 0);
    }, 0);
    cartCount.textContent = totalItems;
    cartCount.setAttribute("aria-label", totalItems + " items in cart");
  }

  function showToast(message) {
    const toastElement = document.getElementById("appToast");
    const messageElement = document.getElementById("toastMessage");
    if (!toastElement || !messageElement || typeof bootstrap === "undefined") return;

    messageElement.textContent = message;
    bootstrap.Toast.getOrCreateInstance(toastElement, { delay: 2200 }).show();
  }

  function addToCart(button) {
    const productId = Number(button.dataset.id);
    const cart = getCart();
    const existingItem = cart.find(function (item) {
      return item.id === productId;
    });

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        id: productId,
        name: button.dataset.name,
        price: Number(button.dataset.price),
        image: button.dataset.image,
        quantity: 1
      });
    }

    saveCart(cart);
    showToast(button.dataset.name + " added to your cart.");
  }

  function setUpAddToCartButtons() {
    document.querySelectorAll(".add-to-cart").forEach(function (button) {
      button.addEventListener("click", function () {
        addToCart(button);
      });
    });
  }

  function setUpImageFallbacks() {
    document.querySelectorAll("img").forEach(function (image) {
      image.addEventListener("error", function () {
        image.src = "https://placehold.co/700x500/fff3ed/f4511e?text=QuickBite";
        image.alt = "QuickBite food image unavailable";
      }, { once: true });
    });
  }

  function fixLegacyLinks() {
    document.querySelectorAll(".details-link").forEach(function (link) {
      link.href = "menu.html";
      link.textContent = "View Menu";
    });
  }

  function setUpScrollAnimations() {
    const animatedElements = document.querySelectorAll(".fade-up");
    if (!("IntersectionObserver" in window)) {
      animatedElements.forEach(function (element) {
        element.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(function (entries, currentObserver) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    animatedElements.forEach(function (element) {
      observer.observe(element);
    });
  }

  function setUpBackToTop() {
    const backToTopButton = document.getElementById("backToTop");
    if (!backToTopButton) return;

    window.addEventListener("scroll", function () {
      backToTopButton.classList.toggle("show", window.scrollY > 450);
    }, { passive: true });

    backToTopButton.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    updateCartCount();
    setUpAddToCartButtons();
    setUpScrollAnimations();
    setUpBackToTop();
    setUpImageFallbacks();
    fixLegacyLinks();

    const year = document.getElementById("currentYear");
    if (year) year.textContent = new Date().getFullYear();
  });

  window.QuickBite = {
    getCart: getCart,
    saveCart: saveCart,
    updateCartCount: updateCartCount,
    showToast: showToast
  };
}());
