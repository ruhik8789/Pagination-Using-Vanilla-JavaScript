// Created an array of 50 items with unique IDs and titles
const items = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  title: `Item ${i + 1}`,
}));

// Selecting the necessary DOM elements
const itemsContainer = document.querySelector(".items-container");

const prevBtn = document.querySelector(".previous-btn");

const nextBtn = document.querySelector(".next-btn");

const currentPage = document.querySelector(".current-page");

// Initial page number
let pageNo = 1;

// Function to render items based on the current page number
function renderItems() {
  let startIndex = (pageNo - 1) * 10;
  let endIndex = startIndex + 10;

  let paginatedItems = items.slice(startIndex, endIndex);
  itemsContainer.innerHTML = paginatedItems
    .map(
      (item) => `
        <div class="item">
            <h3>${item.title}</h3>
        </div>
        `,
    )
    .join("");
}

// Event listeners for the previous button to naviagte through the pages
prevBtn.addEventListener("click", () => {
  if (pageNo > 1) {
    pageNo--;
    renderItems();
  }
});

// Event listeners for the next button to naviagte through the pages
nextBtn.addEventListener("click", () => {
  if (pageNo < Math.ceil(items.length / 10)) {
    pageNo = pageNo + 1;
    renderItems();
  }
});

// Initial rendering of items when the page loads
renderItems();