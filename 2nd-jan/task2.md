# JavaScript Long Assignment: Library Manager

Build a small library program using the data below. Print your answers with `console.log()`.

```javascript
const books = [
  {
    title: "  the jungle book ",
    author: { name: "Rudyard Kipling" },
    price: 249.5,
    copies: 3,
    addedOn: "2026-03-10"
  },
  {
    title: "MALGUDI DAYS",
    author: { name: "R. K. Narayan", city: "Mysuru" },
    price: 199,
    copies: 0,
    addedOn: "2026-09-25"
  },
  {
    title: "wings of fire",
    price: 0,
    addedOn: "2026-12-01"
  }
];
```

## Part 1: Symbols

**Task 1:** Create a symbol called `bookId`. Give the three books the IDs `1`, `2` and `3` using it, then print each ID.

**Task 2:** Print `Object.keys(books[0])` and `JSON.stringify(books[0])`. Is the ID shown?

**Optional task:** Check `Symbol("book") === Symbol("book")`. Write the reason for the result in a comment.

## Part 2: Optional chaining and nullish coalescing

**Task 1:** Print each author's name and city using `?.`. Use `??` to print `"Unknown author"` or `"City not known"` if missing.

**Task 2:** Print each book's number of copies. If it is missing, print `"Not counted"`.

**Optional task:** Change `??` to `||` in Task 2. What happens to the book with `0` copies? Why?

## Part 3: Math

**Task 1:** Find the total and average price of all books.

**Task 2:** Find the highest and lowest price using `Math.max()` and `Math.min()`.

**Optional task:** Pick a random book using `Math.random()` and `Math.floor()`.

## Part 4: Date

**Task 1:** Print the year and month each book was added. Remember that `getMonth()` starts at `0`.

**Task 2:** Find how many days ago each book was added.

**Optional task:** Add 14 days to today to get a return date.

## Part 5: String methods

**Task 1:** Remove extra spaces from each title and change it to title case, such as `"The Jungle Book"`.

**Task 2:** Check if each title contains `"fire"`, ignoring capital letters.

**Optional task:** Change `"the jungle book"` to `"the-jungle-book"` using `replaceAll()`.

## Part 6: Number methods

**Task 1:** Show each price with two decimal places using `toFixed()`.

**Task 2:** Format each ID as `BK-001` using `padStart()`.

**Optional task:** Compare `Number("12 books")` and `parseInt("12 books")`. Why are they different?

## Final challenge

Write a function `showBook(book)` that prints one line for each book, like this:

```
BK-001 | The Jungle Book | Rudyard Kipling | ₹249.50 | 3 copies
BK-002 | Malgudi Days | R. K. Narayan | ₹199.00 | 0 copies
BK-003 | Wings Of Fire | Unknown author | ₹0.00 | Not counted
```
