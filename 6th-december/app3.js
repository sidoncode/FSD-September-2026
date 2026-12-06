// Adding, Updating and Deleting Object Properties

let student = {
    name: "John Doe",
    age: 20,
    gender: "Male",
    course: ["Algorithms", "Web Development"],
    marks: 66
}
/**
// access the object property
console.log(student);

// modify the object property
student.age = 21;

console.log(student.age); // 21
// add a new property to the object
student.city = "New York";  

console.log(student.city);

// delete a property from the object
delete student.marks;
console.log(student.marks); // undefined

console.log(student);
 */

delete student.marks;
console.log(student.marks); 
let student2 ={
    name: "John Doe",
    age: 20,
    gender: "Male",
    course:{
        name: "Algorithms",
        duration: "3 months"
    }
}

console.log(student2.address?.city);