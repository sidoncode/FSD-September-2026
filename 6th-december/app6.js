// destruct

let student={
    name: "John Doe",
    age: 20,
    gender: "Male",
    course: ["Algorithms", "Web Development"],
    marks: 66
}
// destructuring assignment

/**
    let name = student.name;
    let age = student.age;
    let gender = student.gender;
    let course = student.course;
    let marks = student.marks;
*/

let {name, age, gender, course, marks} = student;
console.log(name, age, gender, course, marks);
