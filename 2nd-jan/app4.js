let age = 0;

console.log(age || 18); 
console.log(0 ?? 18); 

/**
 || -> logical OR ( uses the right value only when the left value is falsy)
 ?? -> nullish coalescing ( uses the right value only when the left value is null or undefined)
 */