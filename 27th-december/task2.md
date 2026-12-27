# Practice Pack: 3 More Tasks

Add three features to your **Modular Product List**. About two thirds of each task file is written for you.

## Before you start

Your app must already show, add, edit and delete products.

## How to do each task

1. Create the new file and copy the code into it.
2. Replace every `______` using the **HINT** comment above it.
3. Make the small changes to the other files.
4. Save, refresh and test.

Do one task at a time. If something fails, press **F12** and read the **Console**.

## Task 1: Search products by name

**Goal:** Type in a box and see only the matching products.

### Complete the code

**New file: `js/search.js`**

```javascript
import { state } from './state.js';

export function searchProducts(word) {
  const search = word.trim().toLowerCase();

  // HINT 1: which array method keeps only the items that pass a test?
  return state.products.______((product) => {

    // HINT 2: make the title lowercase too, so "BAG" matches "bag"
    const title = product.title.______();

    // HINT 3: which string method checks if a text contains another text?
    return title.______(search);
  });
}
```

### Connect it (ready-made)

In `index.html`, add this below the `</form>` line:

```html
<input id="search" placeholder="Search products">
```

In `js/main.js`, add this import below the other imports:

```javascript
import { searchProducts } from './search.js';
```

Then add this at the bottom:

```javascript
// SEARCH while the user types
document.querySelector('#search').addEventListener('input', (event) => {
  showProducts(searchProducts(event.target.value));
});
```

**Check:** Type part of a product name. Only matching products stay. Clear the box to see them all.

## Task 2: Rename a product

**Goal:** Click **Rename** and give a product a new name.

### Complete the code

**New file: `js/rename.js`**

```javascript
import { request } from './api.js';
import { state } from './state.js';

export async function renameProduct(id, title) {
  // HINT 1: we change only ONE field. Which method: PUT or PATCH?
  await request(`/${id}`, '______', { title });

  // HINT 2: which array method returns the first matching item?
  const product = state.products.______((item) => item.id === id);

  // HINT 3: what should the old title be replaced with?
  product.title = ______;
}
```

### Connect it (ready-made)

In `js/ui.js`, add this line inside `item.append(...)`, just after `text,`:

```javascript
createButton('Rename', 'rename', product.id),
```

In `js/main.js`, add this import below the other imports:

```javascript
import { renameProduct } from './rename.js';
```

Then add this at the bottom:

```javascript
// RENAME when "Rename" is clicked
document.querySelector('#list').addEventListener('click', (event) => {
  const { action, id } = event.target.dataset;
  if (action !== 'rename') return;

  const title = prompt('New name:')?.trim();
  if (!title) return; // cancelled or empty

  run(() => renameProduct(Number(id), title), 'Product renamed.');
});
```

**Check:** Click **Rename**, type a name and press OK. The list shows the new name.

## Task 3: Sort by price

**Goal:** Click a button to show the cheapest products first.

### Complete the code

**New file: `js/sort.js`**

```javascript
import { state } from './state.js';

export function sortByPrice() {
  // HINT 1: copy the array first. Three dots spread the items into a new array
  const copy = [______state.products];

  // HINT 2: which array method puts items in order?
  copy.______((a, b) => {

    // HINT 3: for low to high, subtract b's price from which value?
    return ______ - b.price;
  });

  return copy;
}
```

### Connect it (ready-made)

In `index.html`, add this below the `</form>` line:

```html
<button id="sort-btn" type="button">Sort: low to high</button>
```

In `js/main.js`, add this import below the other imports:

```javascript
import { sortByPrice } from './sort.js';
```

Then add this at the bottom:

```javascript
// SORT when the button is clicked
document.querySelector('#sort-btn').addEventListener('click', () => {
  showProducts(sortByPrice());
});
```

**Check:** Click the button. The cheapest product is at the top.

## Good to know

- After you add, edit or delete, the full list is shown again in its original order.
- The practice API does not save changes, so a refresh brings back the original products.
