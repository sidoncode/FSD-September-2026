class Employee{
    #calculateSalary(){}
    
    displaySalary(){
        console.log(this.#calculateSalary());
    }
}
const emp1 = new Employee();
emp1.displaySalary();