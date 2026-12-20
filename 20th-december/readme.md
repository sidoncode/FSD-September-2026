# Assignment: Employee Management Mini System (TypeScript)

**Date:** 20th December 2026
**Topics covered:** Union Types, Literal Types, Generics (functions and interfaces), `Partial`, `Pick`, `Omit`, `Record`

---

## Objective

Build a small employee management module in a single file, `assignment.ts`. It should use every concept taught in class. Each task below maps to one or more topics.

---

## Setup

```bash
npm install -g typescript
tsc --init
tsc assignment.ts
node assignment.js
```

---

## Base Interface (use for all tasks)

```ts
interface Employee {
    id: number;
    name: string;
    email: string;
    salary: number;
    department: string;
}
```

---

## Task 1: Union Types

1. Create a variable `employeeId` of type `number | string`. Assign it `101`, then `"EMP-202A"`, and log it each time.
2. Write a function `displayID(id: number | string): void` that prints `ID: <id>`.
3. Call `displayID` with one number and one string.

**Expected output**

```
ID: 101
ID: EMP-202A
```

---

## Task 2: Literal Types

1. Create a type `TaskStatus` that allows only `"success" | "error" | "pending"`.
2. Declare `let status: TaskStatus` and assign all three valid values one by one.
3. Try assigning `"completed"`. Note the compile error in a comment.
4. Write a function `updateStatus(empId: number, status: TaskStatus): string` that returns a message such as `Employee 101 task is pending`.

---

## Task 3: Generic Functions

1. Write one generic function `getValue<T>(value: T): T` that returns the value it receives.
2. Call it with a `number`, a `string`, and an `Employee` object.
3. Add a comment explaining what `T` is (the type parameter).
4. Compare it with separate `getNumber` and `getString` functions and explain in a comment why the generic version is better.

---

## Task 4: Generic Interface

1. Create `interface Box<T> { value: T; }`.
2. Create `Box<number>` (an employee ID), `Box<string>` (an employee name) and `Box<Employee>` (a full employee).
3. Extend it with a second interface, `ApiResponse<T> { status: TaskStatus; data: T; }`, so that it reuses your literal type from Task 2.
4. Create one `ApiResponse<Employee>` and one `ApiResponse<string>` example.

---

## Task 5: Utility Type `Partial<T>`

1. Create `type PartialEmployee = Partial<Employee>`.
2. Write a function `updateEmployee(emp: Employee, changes: PartialEmployee): Employee` that returns a new employee with the changes applied (use the spread operator).
3. Test it by updating only the `salary`, then only the `email` and `department`.

---

## Task 6: Utility Types `Pick<T, K>` and `Omit<T, K>`

1. Create `type EmployeeBasicInfo = Pick<Employee, "id" | "name" | "email">`.
2. Create `type EmployeePublicInfo = Omit<Employee, "salary">`.
3. Write `getBasicInfo(emp: Employee): EmployeeBasicInfo`.
4. Write `getPublicInfo(emp: Employee): EmployeePublicInfo`.
5. Log both results for the same employee and confirm that `salary` is absent from the public info.

---

## Task 7: Utility Type `Record<K, V>`

1. Create `type SalaryRecord = Record<string, number>` and store at least 3 employee names with salaries.
2. Create `type DepartmentHeadCount = Record<string, number>` (department name → number of employees).
3. Create `type StatusReport = Record<number, TaskStatus>` (employee id → task status).
4. Print one value from each record using bracket notation.

---

## Task 8: Combined Challenge

Bring everything together:

1. Create an array of at least 4 `Employee` objects.
2. Write a generic function `findById<T extends { id: number }>(items: T[], id: number): T | undefined`.
3. Write a function `getEmployeeSummary(id: number | string): ApiResponse<EmployeePublicInfo | string>` that:
   - accepts a union type for the id (convert it if it is a string),
   - returns `status: "success"` with the public info (no salary) when the employee is found,
   - returns `status: "error"` with an error message string when it is not found.
4. Build a `Record<string, number>` of total salary per department from the array.
5. Log the results for a valid id, an invalid id, and the salary-by-department record.

---

## Submission Checklist

- [ ] Single file `assignment.ts` with the tasks clearly separated by comments (`// Task 1`, `// Task 2`, ...)
- [ ] Code compiles with no errors (except the one intentional literal-type error, which must be commented out)
- [ ] All eight topics are used at least once: union, literal, generic function, generic interface, `Partial`, `Pick`, `Omit`, `Record`
- [ ] Output shown by running `node assignment.js`
- [ ] Pushed to your GitHub repo under `20th-december/assignment.ts`

---

## Evaluation

| Criteria | Marks |
|---|---|
| Union and literal types (Tasks 1-2) | 20 |
| Generic functions and interfaces (Tasks 3-4) | 25 |
| Utility types: `Partial`, `Pick`, `Omit`, `Record` (Tasks 5-7) | 30 |
| Combined challenge (Task 8) | 20 |
| Code cleanliness and comments | 5 |
| **Total** | **100** |

---

## Bonus (optional, +10)

Add a `ReadonlyEmployee = Readonly<Employee>` type and show that reassigning one of its properties gives a compile error.
