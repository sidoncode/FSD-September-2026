// array of objects
/**
 * 1. access the array
 * 2. access the object inside the array
 */

let students = [
    {
        name: "John Doe",
        age: 20,
        gender: "Male",
        course: ["Algorithms", "Web Development"],
        marks: 66
    },
    {
        name: "Jane Smith",
        age: 22,
        gender: "Female",
        course: ["Data Structures", "Machine Learning"],
        marks: 75
    },
    {
        name: "Mike Johnson",
        age: 21,
        gender: "Male",
        course: ["Database Management", "Cloud Computing"],
        marks: 80
    }
]

console.log(students[0]); // this print first array
// specific property Object of an array
console.log(students[0].name); // this print first array name