# Starter Kit: Modular Product List

Your job is to finish **4 small functions**. Everything else is ready for you.

## Why are we doing this?

Most apps you use work with data: online shops, to-do lists, social media. They all **create, read, update and delete** it. This is called **CRUD**, and it is a core skill in web development.

This project lets you practise CRUD with a free practice API, so you do not need to build a server or database.

## What you will get

By the end you will have:

- A working page that shows, adds, edits and deletes products
- Practice with `fetch`, `async` / `await` and the HTTP methods
- Practice with arrays: `push`, `find` and `filter`
- Experience splitting code into modules with `import` and `export`

## Project overview, step by step

| Step | What you do | Result |
|---|---|---|
| 1 | Create the folder and files | Project is ready |
| 2 | Copy the starter code | Page opens and says what is left to do |
| 3 | Finish `read.js` | Products appear |
| 4 | Finish `create.js` | You can add products |
| 5 | Finish `update.js` | You can edit prices |
| 6 | Finish `delete.js` | You can delete products |

How the parts connect:

```text
you click -> main.js -> read / create / update / delete -> api.js -> Fake Store API
               |
               +-----> ui.js (redraws the page)
```

## Step 1: Create the folder

```text
product-list/
├── index.html
├── style.css
└── js/
    ├── api.js       (ready)
    ├── state.js     (ready)
    ├── ui.js        (ready)
    ├── main.js      (ready)
    ├── read.js      (your task)
    ├── create.js    (your task)
    ├── update.js    (your task)
    └── delete.js    (your task)
```

## Step 2: Copy the ready-made code

**`index.html`**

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

**`style.css`**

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

**`js/api.js`**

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

**`js/state.js`**

```javascript
// The data our app remembers, shared by all files
export const state = {
  products: [],
};
```

**`js/ui.js`**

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

**`js/main.js`**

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
    showMessage(error.message);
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

Also copy the four task files from the next section as they are.

**Run it** with the VS Code **Live Server** extension, or run `python -m http.server 5500` in the folder and open <http://localhost:5500>. Double-clicking `index.html` will not work.

You should see **"TODO: finish read.js"**. That is your first task.

## Steps 3 to 6: Your tasks

Try each task yourself first. Open one hint at a time, only when you are stuck.

### Task 1: Read

```javascript
import { request } from './api.js';
import { state } from './state.js';

export async function readProducts() {
  // TODO: get 5 products and save them in state.products
  throw new Error('TODO: finish read.js');
}
```

<details>
<summary>Hint 1: Think about it</summary>

The page needs data. Which HTTP method only reads data?

</details>

<details>
<summary>Hint 2: What to use</summary>

Use the `request` helper. It uses `GET` by default. To get only 5 products, the path is `?limit=5`.

</details>

<details>
<summary>Hint 3: Almost there</summary>

It is one line. `request` returns a promise, so wait for it:

```javascript
state.products = await ______('?limit=5');
```

</details>

**You are done when:** 5 products appear. Remove the `throw` line.

### Task 2: Create

```javascript
import { request } from './api.js';
import { state } from './state.js';

export async function createProduct(title, price) {
  // TODO: send the new product, then add it to the list
  throw new Error('TODO: finish create.js');
}
```

<details>
<summary>Hint 1: Think about it</summary>

There are two jobs: tell the API, then update your own list.

</details>

<details>
<summary>Hint 2: What to use</summary>

Call `request` with an empty path, the method `POST` and an object holding `title` and `price`. Then `push` the product into `state.products`.

</details>

<details>
<summary>Hint 3: Almost there</summary>

Fill in the blanks. Each product needs its own `id`:

```javascript
const newProduct = { title, price };
await request('', '______', newProduct);
state.products.______({ id: Date.now(), ...newProduct });
```

</details>

**You are done when:** A new product appears at the end of the list. Remove the `throw` line.

### Task 3: Update

```javascript
import { request } from './api.js';
import { state } from './state.js';

export async function updatePrice(id, price) {
  // TODO: send the new price, then change it in the list
  throw new Error('TODO: finish update.js');
}
```

<details>
<summary>Hint 1: Think about it</summary>

You need to know which product to change. The `id` tells you.

</details>

<details>
<summary>Hint 2: What to use</summary>

Send a `PATCH` request to `/id` with `{ price }`. Then use `find` to get that product from `state.products`.

</details>

<details>
<summary>Hint 3: Almost there</summary>

Fill in the blanks:

```javascript
await request(`/${id}`, '______', { price });
const product = state.products.______((item) => item.id === id);
product.price = ______;
```

</details>

**You are done when:** The price changes on screen. Remove the `throw` line.

### Task 4: Delete

```javascript
import { request } from './api.js';
import { state } from './state.js';

export async function deleteProduct(id) {
  // TODO: delete on the API, then remove it from the list
  throw new Error('TODO: finish delete.js');
}
```

<details>
<summary>Hint 1: Think about it</summary>

After deleting, your list should hold every product except one.

</details>

<details>
<summary>Hint 2: What to use</summary>

Send a `DELETE` request to `/id`. Then use `filter` on `state.products`.

</details>

<details>
<summary>Hint 3: Almost there</summary>

Fill in the blanks:

```javascript
await request(`/${id}`, '______');
state.products = state.products.______((item) => item.id !== ______);
```

</details>

**You are done when:** The product disappears. Remove the `throw` line.

## Good to know

- The API only pretends to save. After a refresh, the original products come back.
- Stuck? Press **F12** and read the message in the **Console**.

## Think about it

1. Why is `api.js` a separate file?
2. What would happen if you changed the API but not `state.products`?
3. Which array method would help you search products by name?
