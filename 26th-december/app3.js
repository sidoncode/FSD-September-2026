class Student {
    constructor(name, age){
        this.name = name;
        this.age = age;
    }
    rewriteName(name){
        return "hello " + name;
    }   
}

const s1 = new Student("Alice", 22);
s1.rewriteName("Alice");