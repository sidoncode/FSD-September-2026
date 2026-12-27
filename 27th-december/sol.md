# Student Helper Guide: Modular Product List

A beginner CRUD project using **HTML, CSS, JavaScript** and [Fake Store API](https://fakestoreapi.com). Each operation lives in its own file.

## What is modular code?

Modular code is split into small files, each with **one job**. A file shares code with `export`, and another file uses it with `import`. This makes code easier to read, fix and reuse.

## Project structure

```text
product-list/
├── index.html
├── style.css
└── js/
    ├── api.js       # Sends requests
    ├── state.js     # Holds the product list
    ├── ui.js        # Draws the page
    ├── read.js      # READ
    ├── create.js    # CREATE
    ├── update.js    # UPDATE
    ├── delete.js    # DELETE
    └── main.js      # Connects everything
```

```text
user action -> main.js -> create / read / update / delete -> api.js -> Fake Store API
                  |
                  +-----> ui.js (redraws the page)
```

> **Important:** modules do not work if you double-click `index.html`. Use the VS Code **Live Server** extension, or run `python -m http.server 5500` in the project folder and open <http://localhost:5500>.

> **Good to know:** this practice API does not really save changes. After a refresh, the original products come back.

## Step 1: HTML

**File: `index.html`**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Product List</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>My Product List</h1>

  <form id="add-form">
    <input id="title" placeholder="Product name" required>
    <input id="price" type="number" min="1" step="0.01" placeholder="Price" required>
    <button type="submit">Add</button>
  </form>

  <p id="message">Loading...</p>
  <ul id="list"></ul>

  <script type="module" src="js/main.js"></script>
</body>
</html>
```

`type="module"` turns on `import` and `export`. We only load `main.js`; it pulls in the rest.

## Step 2: CSS

**File: `style.css`**

```css
body {
  font-family: Arial, sans-serif;
  max-width: 600px;
  margin: 30px auto;
  padding: 0 15px;
}

input, button {
  padding: 8px;
  font-size: 1rem;
}

button { cursor: pointer; }

ul {
  list-style: none;
  padding: 0;
}

li {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 0;
  border-bottom: 1px solid #ddd;
}

li span { flex: 1; }
```

## Step 3: Shared files

**File: `js/api.js`**

```javascript
const BASE_URL = 'https://fakestoreapi.com/products';

// One helper for every request
export async function request(path = '', method = 'GET', body) {
  const options = { method };

  if (body) {
    options.headers = { 'Content-Type': 'application/json' };
    options.body = JSON.stringify(body);
  }

  const response = await fetch(BASE_URL + path, options);
  if (!response.ok) throw new Error('Request failed');

  return response.json();
}
```

**File: `js/state.js`**

```javascript
// The data our app remembers, shared by all files
export const state = {
  products: [],
};
```

**File: `js/ui.js`**

```javascript
// Everything that changes the page lives here
const list = document.querySelector('#list');
const message = document.querySelector('#message');

export function showMessage(text) {
  message.textContent = text;
}

function createButton(text, action, id) {
  const button = document.createElement('button');
  button.textContent = text;
  button.dataset.action = action; // which operation
  button.dataset.id = id;         // which product
  return button;
}

export function showProducts(products) {
  list.innerHTML = ''; // empty the list first

  products.forEach((product) => {
    const item = document.createElement('li');

    const text = document.createElement('span');
    text.textContent = `${product.title} - $${product.price}`;

    item.append(
      text,
      createButton('Edit price', 'edit', product.id),
      createButton('Delete', 'delete', product.id)
    );
    list.append(item);
  });
}
```

## Step 4: Read

**File: `js/read.js`**

```javascript
import { request } from './api.js';
import { state } from './state.js';

// READ: get products from the API
export async function readProducts() {
  state.products = await request('?limit=5');
}
```

**File: `js/main.js`**

```javascript
import { state } from './state.js';
import { showProducts, showMessage } from './ui.js';
import { readProducts } from './read.js';

// Run one operation, then redraw the page
async function run(operation, successText) {
  try {
    await operation();
    showProducts(state.products);
    showMessage(successText);
  } catch (error) {
    showMessage('Something went wrong. Please try again.');
  }
}

// READ when the page opens
run(readProducts, '');
```

`run` does the common work for every operation: run it, redraw, show a message, and catch errors.

**Checkpoint:** you should see 5 products. The buttons start working in the next steps.

## Step 5: Create

**New file: `js/create.js`**

```javascript
import { request } from './api.js';
import { state } from './state.js';

// CREATE: add a new product
export async function createProduct(title, price) {
  const newProduct = { title, price };
  await request('', 'POST', newProduct);

  // Date.now() gives each new product a different id
  state.products.push({ id: Date.now(), ...newProduct });
}
```

**In `js/main.js`**, add this import below the other imports:

```javascript
import { createProduct } from './create.js';
```

Then add this at the bottom:

```javascript
// CREATE when the form is submitted
const form = document.querySelector('#add-form');

form.addEventListener('submit', (event) => {
  event.preventDefault(); // stop the page from reloading

  const title = document.querySelector('#title').value;
  const price = Number(document.querySelector('#price').value);

  run(() => createProduct(title, price), 'Product added.');
  form.reset();
});
```

The operation file handles the data. `main.js` handles the form.

**Checkpoint:** add a product. It appears at the end of the list.

## Step 6: Update

**New file: `js/update.js`**

```javascript
import { request } from './api.js';
import { state } from './state.js';

// UPDATE: change the price of one product
export async function updatePrice(id, price) {
  await request(`/${id}`, 'PATCH', { price });

  const product = state.products.find((item) => item.id === id);
  product.price = price;
}
```

**In `js/main.js`**, add this import below the other imports:

```javascript
import { updatePrice } from './update.js';
```

Then add this at the bottom:

```javascript
// UPDATE when "Edit price" is clicked
document.querySelector('#list').addEventListener('click', (event) => {
  const { action, id } = event.target.dataset;
  if (action !== 'edit') return;

  const price = Number(prompt('New price:'));
  if (!(price > 0)) return; // cancelled or not a valid price

  run(() => updatePrice(Number(id), price), 'Price updated.');
});
```

`PATCH` sends only the part that changes.

**Checkpoint:** click **Edit price** and enter a new number.

## Step 7: Delete

**New file: `js/delete.js`**

```javascript
import { request } from './api.js';
import { state } from './state.js';

// DELETE: remove one product
export async function deleteProduct(id) {
  await request(`/${id}`, 'DELETE');

  state.products = state.products.filter((item) => item.id !== id);
}
```

**In `js/main.js`**, add this import below the other imports:

```javascript
import { deleteProduct } from './delete.js';
```

Then add this at the bottom:

```javascript
// DELETE when "Delete" is clicked
document.querySelector('#list').addEventListener('click', (event) => {
  const { action, id } = event.target.dataset;
  if (action !== 'delete') return;

  run(() => deleteProduct(Number(id)), 'Product deleted.');
});
```

`filter` keeps every product except the deleted one.

**Checkpoint:** click **Delete**. The product disappears.

## Final `js/main.js`

Compare yours with this:

```javascript
import { state } from './state.js';
import { showProducts, showMessage } from './ui.js';
import { readProducts } from './read.js';
import { createProduct } from './create.js';
import { updatePrice } from './update.js';
import { deleteProduct } from './delete.js';

// Run one operation, then redraw the page
async function run(operation, successText) {
  try {
    await operation();
    showProducts(state.products);
    showMessage(successText);
  } catch (error) {
    showMessage('Something went wrong. Please try again.');
  }
}

// READ when the page opens
run(readProducts, '');

// CREATE when the form is submitted
const form = document.querySelector('#add-form');

form.addEventListener('submit', (event) => {
  event.preventDefault(); // stop the page from reloading

  const title = document.querySelector('#title').value;
  const price = Number(document.querySelector('#price').value);

  run(() => createProduct(title, price), 'Product added.');
  form.reset();
});

// UPDATE when "Edit price" is clicked
document.querySelector('#list').addEventListener('click', (event) => {
  const { action, id } = event.target.dataset;
  if (action !== 'edit') return;

  const price = Number(prompt('New price:'));
  if (!(price > 0)) return; // cancelled or not a valid price

  run(() => updatePrice(Number(id), price), 'Price updated.');
});

// DELETE when "Delete" is clicked
document.querySelector('#list').addEventListener('click', (event) => {
  const { action, id } = event.target.dataset;
  if (action !== 'delete') return;

  run(() => deleteProduct(Number(id)), 'Product deleted.');
});
```

## Common mistakes

| Problem | Fix |
|---|---|
| Page stays on "Loading..." and the Console shows a CORS error | Use a local server, not a double-click |
| `does not provide an export named` | Check the word `export` and the spelling of the name |
| `Failed to load module script` or 404 | Check the file name, and include `.js` in the `import` |
| `createProduct is not defined` | Add its `import` line in `main.js` |

## Try it yourself

1. Show 10 products instead of 5.
2. Add an **Edit name** feature in a new file, `rename.js`.
3. Ask "Are you sure?" before deleting. *Hint: use `confirm()`.*
