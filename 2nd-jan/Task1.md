# JavaScript Mini Assignment

Use this code to complete the four short tasks. Print your answers with `console.log()`.

```javascript
const student = {
  name: "  asha verma ",
  nickname: "",
  marks: 86.456,
  address: { city: "Pune" }
};
```

## Task 1: Symbols

1. Create a symbol called `id`.
2. Add it to `student` with the value `101`, using `student[id]`.
3. Print the ID.
4. Print `Object.keys(student)`. Can you see the symbol?

## Task 2: Optional chaining and nullish coalescing

1. Print the city using `?.`.
2. Print `student.contact?.phone`. What do you get?
3. Use `??` to print `"No phone"` instead.
4. Try `student.nickname ?? "Friend"` and `student.nickname || "Friend"`. What is different?

## Task 3: Date and Math

1. Print the current year using `new Date()`.
2. Use `Math.round()`, `Math.floor()` and `Math.ceil()` on the marks.
3. Find the largest of `10, 25, 8` using `Math.max()`.
4. Print a random number from 1 to 10.

## Task 4: String and number methods

1. Remove the extra spaces from the name using `trim()`.
2. Print the name in capital letters.
3. Check if the name contains `"verma"` using `includes()`.
4. Show the marks with one decimal place using `toFixed()`.
5. Convert `"50"` to a number and add `10`.
