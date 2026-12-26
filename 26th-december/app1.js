const student = {
    name: "John Doe",
    age: 20,
    major: "Computer Science",
}



student.displayDetails = function(){
    console.log(`Name: ${this.name}`);
    console.log(`Age: ${this.age}`);
    console.log(`Major: ${this.major}`);
}
student.displayDetails();