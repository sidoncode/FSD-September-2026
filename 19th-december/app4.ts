interface company{
    name: string;
    location: string;
    readonly revenue: number;
}
let comp1: company = {
    name: "Tech Solutions",
    location: "New York",
    revenue: 1000000,
};
console.log(comp1);
comp1.revenue = 2000000; // Error: Cannot assign to 'revenue' because it is a read-only property.