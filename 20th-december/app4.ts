function getNumber(value: number): number {
    return value;
}

function getString(value: string): string {
    return value;
}

console.log(getNumber(100));
console.log(getString("Hello"));

/**
 * function functionName<T>(value: T): T {
 *    return value;
 * }
 * T -> type parameter
 */