# 📄 Pagination with Vanilla JavaScript

A simple and interactive **Pagination Component** built using **Vanilla JavaScript, HTML, and CSS**.

The application displays a limited number of items per page and allows users to navigate between pages using **Previous** and **Next** buttons.

This project demonstrates important JavaScript concepts commonly used in real-world frontend development and asked in **frontend machine coding interviews**.

---

## 🚀 Features

- ✅ Displays a fixed number of items per page
- ✅ Previous and Next page navigation
- ✅ Dynamically calculates the start and end indexes
- ✅ Uses `slice()` to display only the current page's items
- ✅ Prevents navigation before the first page
- ✅ Prevents navigation beyond the last page
- ✅ Dynamically updates the current page number
- ✅ Disables the Previous button on the first page
- ✅ Disables the Next button on the last page
- ✅ Responsive and clean UI
- ✅ Built entirely with Vanilla JavaScript — no external libraries or frameworks

---

## 🛠️ Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)

---

## 📂 Project Structure

```text
pagination/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

---

## 📖 How It Works

The pagination functionality follows this flow:

```text
Page loads
    ↓
Set currentPage = 1
    ↓
Calculate startIndex and endIndex
    ↓
Use slice() to get current page items
    ↓
Render those items
    ↓

User clicks Next
    ↓
Increase currentPage
    ↓
Recalculate indexes
    ↓
Slice and render next set of items

OR

User clicks Previous
    ↓
Decrease currentPage
    ↓
Recalculate indexes
    ↓
Slice and render previous set of items
```

---

## 📊 Sample Data

The application can use an array of items like this:

```javascript
const items = Array.from({ length: 50 }, (_, index) => ({
  id: index + 1,
  title: `Item ${index + 1}`,
}));
```

This creates:

```javascript
[
  { id: 1, title: "Item 1" },
  { id: 2, title: "Item 2" },
  { id: 3, title: "Item 3" },
  // ...
  { id: 50, title: "Item 50" },
];
```

---

## 🔢 Pagination Variables

The application maintains two important values:

```javascript
let currentPage = 1;

const itemsPerPage = 10;
```

### `currentPage`

Tracks which page the user is currently viewing.

```text
Page 1 → currentPage = 1
Page 2 → currentPage = 2
Page 3 → currentPage = 3
```

### `itemsPerPage`

Defines how many items should be displayed on each page.

```javascript
const itemsPerPage = 10;
```

Therefore:

```text
Page 1 → Items 1–10
Page 2 → Items 11–20
Page 3 → Items 21–30
Page 4 → Items 31–40
Page 5 → Items 41–50
```

---

## 🧠 Calculating the Start and End Indexes

The start index is calculated using:

```javascript
const startIndex = (currentPage - 1) * itemsPerPage;
```

The end index is calculated using:

```javascript
const endIndex = startIndex + itemsPerPage;
```

The current page's items are then selected using:

```javascript
const currentItems = items.slice(startIndex, endIndex);
```

### Example: Page 1

```text
currentPage = 1
itemsPerPage = 10

startIndex = (1 - 1) × 10
           = 0

endIndex = 0 + 10
         = 10
```

Therefore:

```javascript
items.slice(0, 10);
```

This displays the first 10 items.

### Example: Page 2

```text
currentPage = 2
itemsPerPage = 10

startIndex = (2 - 1) × 10
           = 10

endIndex = 10 + 10
         = 20
```

Therefore:

```javascript
items.slice(10, 20);
```

This displays items 11 through 20.

### Example: Page 3

```text
currentPage = 3
itemsPerPage = 10

startIndex = (3 - 1) × 10
           = 20

endIndex = 20 + 10
         = 30
```

Therefore:

```javascript
items.slice(20, 30);
```

This displays items 21 through 30.

---

## ➡️ Next Button Logic

When the user clicks the **Next** button:

```javascript
currentPage++;
renderItems();
```

The page changes like this:

```text
Page 1
   ↓ Click Next
Page 2
   ↓ Click Next
Page 3
```

However, the application should not allow navigation beyond the final page.

The total number of pages is calculated using:

```javascript
const totalPages = Math.ceil(items.length / itemsPerPage);
```

For example:

```text
items.length = 45
itemsPerPage = 10

45 / 10 = 4.5

Math.ceil(4.5) = 5 pages
```

So the Next button logic can check:

```javascript
if (currentPage < totalPages) {
  currentPage++;
  renderItems();
}
```

---

## ⬅️ Previous Button Logic

When the user clicks the **Previous** button:

```javascript
currentPage--;
renderItems();
```

The page changes like this:

```text
Page 3
   ↓ Click Previous
Page 2
   ↓ Click Previous
Page 1
```

The application should not allow navigation before Page 1:

```javascript
if (currentPage > 1) {
  currentPage--;
  renderItems();
}
```

---

## 🔢 Why Use `Math.ceil()`?

Suppose:

```text
Total items    = 45
Items per page = 10
```

The calculation gives:

```text
45 / 10 = 4.5
```

But we cannot have half a page. We need:

```text
Page 1 → 10 items
Page 2 → 10 items
Page 3 → 10 items
Page 4 → 10 items
Page 5 → 5 items
```

Therefore:

```javascript
Math.ceil(4.5);
```

returns:

```text
5
```

So:

```javascript
const totalPages = Math.ceil(items.length / itemsPerPage);
```

ensures that the remaining items receive their own final page.

---

## 🚫 Disabling Navigation Buttons

The Previous button should be disabled when the user is on the first page:

```javascript
previousBtn.disabled = currentPage === 1;
```

The Next button should be disabled when the user is on the final page:

```javascript
nextBtn.disabled = currentPage === totalPages;
```

The logic becomes:

```text
Page 1:
Previous → Disabled ❌
Next     → Enabled  ✅

Middle page:
Previous → Enabled  ✅
Next     → Enabled  ✅

Last page:
Previous → Enabled  ✅
Next     → Disabled ❌
```

---

## 🎨 Rendering the Current Page

A render function can calculate the indexes, extract the correct items, and update the UI:

```javascript
const renderItems = () => {
  const startIndex = (currentPage - 1) * itemsPerPage;

  const endIndex = startIndex + itemsPerPage;

  const currentItems = items.slice(startIndex, endIndex);

  itemsContainer.innerHTML = currentItems
    .map(
      (item) => `
        <div class="item">
          ${item.title}
        </div>
      `
    )
    .join("");

  currentPageElement.textContent = currentPage;

  previousBtn.disabled = currentPage === 1;
  nextBtn.disabled = currentPage === totalPages;
};
```

---

## 💻 Complete JavaScript Logic

```javascript
const items = Array.from({ length: 50 }, (_, index) => ({
  id: index + 1,
  title: `Item ${index + 1}`,
}));

let currentPage = 1;

const itemsPerPage = 10;

const totalPages = Math.ceil(items.length / itemsPerPage);

const itemsContainer = document.querySelector(".items-container");

const previousBtn = document.querySelector(".previous-btn");

const nextBtn = document.querySelector(".next-btn");

const currentPageElement = document.querySelector(".current-page");

const renderItems = () => {
  const startIndex = (currentPage - 1) * itemsPerPage;

  const endIndex = startIndex + itemsPerPage;

  const currentItems = items.slice(startIndex, endIndex);

  itemsContainer.innerHTML = currentItems
    .map(
      (item) => `
        <div class="item">
          ${item.title}
        </div>
      `
    )
    .join("");

  currentPageElement.textContent = currentPage;

  previousBtn.disabled = currentPage === 1;

  nextBtn.disabled = currentPage === totalPages;
};

nextBtn.addEventListener("click", () => {
  if (currentPage < totalPages) {
    currentPage++;
    renderItems();
  }
});

previousBtn.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    renderItems();
  }
});

renderItems();
```

---

## 🧠 JavaScript Concepts Practiced

This project covers several important frontend concepts:

- DOM Manipulation
- Event Listeners
- Array `slice()`
- Array `map()`
- Template Literals
- Dynamic Rendering
- Pagination Logic
- Index Calculations
- `Math.ceil()`
- Button State Management
- Boundary Conditions
- Derived Values
- Single Source of Truth

---

## 🎯 Key Learning

The most important idea in this pagination implementation is that we only maintain one changing variable:

```javascript
let currentPage = 1;
```

Everything else can be derived from it:

```text
                    currentPage
                         │
          ┌──────────────┼──────────────┐
          ↓              ↓              ↓
      startIndex      endIndex      Button states
          │              │
          └──────┬───────┘
                 ↓
       slice(startIndex, endIndex)
                 ↓
          Current page items
                 ↓
              Render UI
```

The core formulas are:

```javascript
const startIndex = (currentPage - 1) * itemsPerPage;

const endIndex = startIndex + itemsPerPage;

const currentItems = items.slice(startIndex, endIndex);
```

This follows an important frontend development principle:

> **Keep the minimum required state and derive everything else from that state whenever possible.**

---

## 🚀 Future Improvements

The pagination component can be further enhanced with:

- Numbered page buttons: `1 2 3 4 5`
- First and Last page buttons
- Ellipsis pagination: `1 2 3 ... 10`
- Dynamic page-size selector: `10 / 20 / 50 items per page`
- Keyboard accessibility
- ARIA labels
- Loading states
- API-based server-side pagination
- URL query parameter synchronization
- Search and filtering support
- Sorting support
- Responsive pagination controls

---

## 📄 License

This project is open-source and available under the MIT License.
