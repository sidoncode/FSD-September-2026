interface Box<T> {
    value: T;
}

let numberBox: Box<number> = 
{ 
    value: 42 
};


let stringBox: Box<string> = 
{ 
    value: "Hello, TypeScript!" 
};