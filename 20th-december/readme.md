# Assignment 2: Library Management System (TypeScript)

**Time allowed:** 1 hour
**Level:** Intermediate, with minimal guidance
**Topics tested:** Union types, literal types, generic functions, generic interfaces, `Partial`, `Pick`, `Omit`, `Record`

---

## Scenario

A small college library wants a simple, type-safe system to manage its books, members and borrowing activity. You are the developer. Build it in **one file**, `library.ts`.

You get the requirements only. Decide the design yourself.

---

## Rules

- Write everything in a single file: `library.ts`.
- Do **not** use `any`.
- Use each of these at least once, in a place where it makes sense:
  - union type
  - literal type
  - generic function
  - generic interface
  - `Partial`
  - `Pick`
  - `Omit`
  - `Record`
- Code must compile with no errors using `tsc library.ts`.
- Mark each part with a comment such as `// Part 1`.

---

## Data You Must Model

**Book**
- id (number)
- title
- author
- price
- category (only: Fiction, Science, History, Technology)
- availability status (only: available, borrowed, reserved)

**Member**
- id (a member can be identified by a number *or* a text code like `"M-204"`)
- name
- email
- phone
- membership type (only: student, faculty, guest)

**Loan**
- which book, which member, borrow date, return date (optional)

---

## Part 1: Modelling (about 10 min)

Create the types and interfaces for Book, Member and Loan, using the constraints above.

Then create:
- a type that holds only the **public** details of a member (name and membership type) without writing the fields again
- a type for a member **without** their phone and email
- a type for a book where every field is **optional**, for use when editing

---

## Part 2: Reusable Containers (about 10 min)

The library's API always returns data in the same wrapper: a status (`"ok"` or `"error"`), a message, and the actual data, which can be any type.

Create one reusable wrapper type and use it with at least three different kinds of data:
- a single book
- a list of members
- a plain text message

Also create one generic function that works on **any** list and returns its first item, or nothing if the list is empty. Test it with books, members and numbers.

---

## Part 3: Core Features (about 25 min)

Implement the following functions.

1. **addBook**: adds a book to the catalogue.
2. **updateBook**: changes only the fields you pass in and leaves the others alone.
3. **findById**: one generic function that finds an item by `id` in a list of books, members or loans. It must work for all three without being rewritten.
4. **borrowBook**: takes a member (by number or text code) and a book id. It must refuse if the book is not available. Return your wrapper type with a clear message.
5. **returnBook**: marks the book available again and records the return date.
6. **getMemberCard**: returns only the public member details, never the phone or email.

Handle the "member not found" and "book not found" cases without crashing.

---

## Part 4: Reports (about 10 min)

Build these using key-value record types:

1. Number of books in each category.
2. Total value (sum of prices) of books in each category.
3. Number of times each member has borrowed a book (keyed by member).
4. A summary of how many books are in each availability status.

Print each report in a readable format.

---

## Part 5: Test It (about 5 min)

At the bottom of the file, write test calls that show:

- at least 5 books and 3 members (use both a number id and a text id)
- a successful borrow
- a failed borrow (book already borrowed)
- a failed borrow (unknown member)
- a return
- a partial update of a book
- all four reports

---

## Hints (only if you are stuck)

- A generic function can limit what `T` is allowed to be.
- Think about which of the utility types *removes*, which *selects*, and which makes things *optional*.
- A function can accept a union type, then check which one it received before using it.
- If your code gets repetitive, a generic is probably the answer.

---

## What to Submit

- `library.ts`
- A screenshot or copy of the output from `node library.js`
- Push to your repo under `20th-december/`

---

## Marking Scheme (100 marks)

| Area | Marks |
|---|---|
| Correct models with literal and union types (Part 1) | 15 |
| Reusable generic wrapper and generic function (Part 2) | 15 |
| All core features work, including error cases (Part 3) | 30 |
| Reports built correctly with record types (Part 4) | 15 |
| Test coverage and clear output (Part 5) | 10 |
| Each required type used meaningfully | 10 |
| Clean code, naming and comments | 5 |

---

## Bonus (+10, optional)

- Add a late fee calculation: 10 rupees per day after 14 days, with the fee stored on the loan.
- Make `Loan` immutable once a book is returned (research `Readonly`).
