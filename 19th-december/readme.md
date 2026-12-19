
# Mini Project – Employee Management System

## Student Practice Project

### Problem Statement

Create a simple Employee Management System using TypeScript.

### Requirements

1. Create an `Employee` interface.
2. Add the following properties:
   - `id` – number
   - `name` – string
   - `department` – string
   - `salary` – number
   - `email` – optional string
   - `employeeCode` – readonly number
3. Create an array containing at least five employees.
4. Display all employee details using a loop.
5. Display employees whose salary is greater than ₹40,000.

### Expected Output

```text
Employee Name: Rahul
Department: IT
Salary: 50000
Email: rahul@gmail.com

Employee Name: Priya
Department: HR
Salary: 60000
Email: priya@gmail.com

Employees with salary greater than 40000:
Rahul
Priya
```

### Instructions to Run

1. Create a file named `employee.ts`.
2. Write your TypeScript solution.
3. Compile the TypeScript file:

```bash
tsc employee.ts
```

4. Run the generated JavaScript file:

```bash
node employee.js
```

### Bonus Challenge

1. Add a new property called `joiningYear`.
2. Display employees from the IT department only.
3. Calculate and display the average salary of all employees.
4. Find the employee receiving the highest salary.
