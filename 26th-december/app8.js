class Animal{
    eat(){
        console.log("Animal is Eating")
    }
}
class Dog extends Animal{
    bark(){
        console.log("Dog is Barking")
    }
}

const dog1 = new Dog()
dog1.bark();
dog1.eat();