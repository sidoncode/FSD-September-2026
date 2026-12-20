// record : key values pairs data storage

type EmployeeSalaryRecord = Record<string, number>;

const employeeSalaries: EmployeeSalaryRecord = {
    "John": 50000,
    "Jane": 60000,
    "Bob": 55000
};

console.log(employeeSalaries["John"]); // Output: 50000
console.log(employeeSalaries["Jane"]); // Output: 60000
console.log(employeeSalaries["Bob"]); // Output: 55000