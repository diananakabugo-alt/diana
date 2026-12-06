/* AI-assisted starter JavaScript: created with OpenAI ChatGPT. Review, understand and adapt it; acknowledge AI assistance as required by the examination paper. */
"use strict";

// Mobile navigation: opens and closes the menu when the visitor taps the menu button.
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", function () {
    const menuIsOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", menuIsOpen);
    menuButton.textContent = menuIsOpen ? "×" : "☰";
  });
}

// Interactive feature 1: filter the jewellery catalogue by name and category.
const searchInput = document.querySelector("#product-search");
const categoryFilter = document.querySelector("#category-filter");
const productCards = document.querySelectorAll(".catalog-item");
const resultCount = document.querySelector("#result-count");
const noResults = document.querySelector("#no-results");

function filterProducts() {
  if (!searchInput || !categoryFilter) return;

  const searchTerm = searchInput.value.toLowerCase().trim();
  const selectedCategory = categoryFilter.value;
  let visibleProducts = 0;

  productCards.forEach(function (card) {
    const productName = card.dataset.name.toLowerCase();
    const productCategory = card.dataset.category;
    const matchesName = productName.includes(searchTerm);
    const matchesCategory = selectedCategory === "all" || productCategory === selectedCategory;

    if (matchesName && matchesCategory) {
      card.hidden = false;
      visibleProducts++;
    } else {
      card.hidden = true;
    }
  });

  resultCount.textContent = "Showing " + visibleProducts + " matching product(s).";
  noResults.hidden = visibleProducts !== 0;
}

if (searchInput && categoryFilter) {
  searchInput.addEventListener("input", filterProducts);
  categoryFilter.addEventListener("change", filterProducts);
}

// Interactive feature 2: recommend a gift using the selected occasion and budget.
const giftButton = document.querySelector("#gift-button");
const occasionSelect = document.querySelector("#occasion");
const budgetSelect = document.querySelector("#budget");
const giftResult = document.querySelector("#gift-result");

function recommendGift() {
  if (!occasionSelect || !budgetSelect || !giftResult) return;

  const occasion = occasionSelect.value;
  const budget = Number(budgetSelect.value);
  let suggestion = "";

  if (occasion === "" || budget === 0) {
    suggestion = "Please choose both an occasion and a budget so we can suggest a piece.";
  } else if (budget <= 50000) {
    suggestion = "Pearl Glow Earrings – UGX 48,000. A thoughtful choice for " + occasion + ".";
  } else if (budget <= 70000) {
    suggestion = "Classic Shine Ring – UGX 65,000. A lovely gift for " + occasion + ".";
  } else if (budget <= 90000) {
    suggestion = "Golden Grace Necklace – UGX 85,000. A memorable gift for " + occasion + ".";
  } else {
    suggestion = "Please contact the shop for a personalised recommendation.";
  }

  giftResult.textContent = suggestion;
}

if (giftButton) {
  giftButton.addEventListener("click", recommendGift);
}
