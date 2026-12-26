class Calculator{
    add(a,b){
        return a+b;
    }
    substract(a,b){
        return a-b;
    }
    multiply(a,b){
        return a*b;
    }
    divide(a,b){
        if(b==0){
            throw new Error("Division by zero is not allowed.");
        }
        return a/b;
    }
}

const calc = new Calculator();
calc.add(5, 3); // returns 8
calc.substract(5, 3); // returns 2
calc.multiply(5, 3); // returns 15
calc.divide(5, 3); // returns 1.6666666666666667