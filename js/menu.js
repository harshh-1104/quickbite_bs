(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    const searchInput = document.getElementById("menuSearch");
    const filterButtons = document.querySelectorAll(".filter-button");
    const menuItems = document.querySelectorAll(".menu-item");
    const noResults = document.getElementById("noResults");
    let activeCategory = "All";

    function filterMenu() {
      const searchTerm = searchInput.value.trim().toLowerCase();
      let visibleCount = 0;

      menuItems.forEach(function (item) {
        const matchesName = item.dataset.name.toLowerCase().includes(searchTerm);
        const matchesCategory = activeCategory === "All" || item.dataset.category === activeCategory;
        const isVisible = matchesName && matchesCategory;
        item.classList.toggle("d-none", !isVisible);
        if (isVisible) visibleCount += 1;
      });

      noResults.classList.toggle("d-none", visibleCount !== 0);
    }

    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        activeCategory = button.dataset.category;
        filterButtons.forEach(function (currentButton) {
          currentButton.classList.toggle("active", currentButton === button);
        });
        filterMenu();
      });
    });

    searchInput.addEventListener("input", filterMenu);

    const requestedCategory = new URLSearchParams(window.location.search).get("category");
    const matchingButton = Array.from(filterButtons).find(function (button) {
      return button.dataset.category.toLowerCase() === String(requestedCategory).toLowerCase();
    });
    if (matchingButton) matchingButton.click();
  });
}());
