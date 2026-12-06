// nested objects

let student2 = {
    name: "John Doe",
    age: 20,
    gender: "Male",
    course: ["Algorithms", "Web Development"],
    marks: 66,
    address: {
        street: "123 Main St",
        city: "New York",
        state: "NY",
        zip: "10001",
        area: {
            name: "Manhattan",
            code: "MHT"
        }
    }
}

console.log(student2.address.city.area.name); 