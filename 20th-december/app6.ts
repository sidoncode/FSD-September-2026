interface Employee {
    id: number;
    name: string;
    email: string;
    salary: number;
    department: string;
}

// partial : this makes all interface properties optional

type PartialEmployee = Partial<Employee>;

let employee: PartialEmployee = {
    id: 101,
    name: "John Doe",
    email: "john.doe@example.com"
};


