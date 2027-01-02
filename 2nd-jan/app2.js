let student = {
    name: 'John Doe',
    age: 20
}

let proxyStudent = new Proxy(student, {
   set(target, property, value) {
    if(property === 'age' && typeof value !== 'number') {
        throw new Error('Age must be a number');
    }
    target[property] = value;
    return true;
   }
})