interface Employee {
    id: number;
    name: string;
    email: string;
    salary: number;
    department: string;
}

type EmployeeBasicInfo = Pick<Employee, "id" | "name" | "email">;

type OmitEmployeeSalary = Omit<Employee, "salary">;

let employeeWithoutSalary: OmitEmployeeSalary = {
    id: 101,
    name: "John Doe",
    email: "Jogndoe@gmail.com",
    department: "Engineering"
};

let employeeBasicInfo: EmployeeBasicInfo = {
    id: 101,
    name: "John Doe",
    email: "JohnDOe@gmail.com"
};