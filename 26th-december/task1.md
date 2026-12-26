**Assignment Code: FSD-03-ASG-06**

# Advanced TypeScript, Error Handling & Browser Storage  \| **Solutions** 

**Instructions:** Carefully read each question. Use Google Docs, Microsoft Word, or a similar tool to create a document where you type out each question along with its answer. Save the document as a PDF, and then upload it to the LMS. Please do not zip or archive the files before uploading them. Each question carries 20 marks.

**Total Marks**: 200

#### 

**Question 1:** You are building an e-commerce checkout flow for an Indian online retailer. When a customer adds items to their shopping cart, the cart data must persist even if the user refreshes or closes the browser tab. However, if the user closes the tab midway through applying a temporary 10-minute discount coupon code, that coupon data should be discarded automatically upon closing the tab.

Which browser storage mechanism should you use for storing the cart items, and which one should you use for the temporary coupon code? Explain why you selected each API and write a small TypeScript snippet demonstrating how to safely save the cart object array into storage.

#### 

#### 

**Question 2:** You are developing a feature for a logistics platform tracking delivery agents in Bengaluru. You receive a JSON string from a third-party server API. You pass this string directly to JSON.parse(), but during peak traffic, the server occasionally returns an invalid HTML error page string instead of JSON, causing the entire frontend web app to crash with an unhandled exception.

How will you refactor your function using try/catch and defensive checks to handle this failure gracefully? Write a TypeScript function parseDeliveryData(rawResponse: string) that handles invalid payloads without crashing and returns null on failure.  

**Question 3:** In a healthcare management web app, a user object can either be a `Patient` or a `Doctor`. A `Patient` object has an `insuranceId` property, while a `Doctor` object has a `medicalLicenseNumber` property. You need to write a UI component function that takes a `user: Patient | Doctor` union and displays their specific credential.

Explain how you can use the `in` operator or a Custom Type Guard (`is`) to distinguish between the two types inside your function. Provide a TypeScript code example demonstrating your chosen approach.

#### 

**Question 4:** You are designing a user management dashboard where every user record from the database has the following full structure:  
`interface UserProfile {`  
  `id: string;`  
  `fullName: string;`  
  `email: string;`  
  `passwordHash: string;`  
  `phoneNumber?: string;`  
  `createdAt: Date;`  
`}`

You need to create two distinct form types using TypeScript Utility Types without redefining properties manually:

1. `UpdateUserProfileInput`: Used for an edit profile form where all user fields are optional, and the `id`, `passwordHash`, and `createdAt` properties are completely omitted.  
2. `ReadOnlyUserCard`: Used for a read-only admin card where all fields from `UserProfile` are required and cannot be modified.

Show the TypeScript code for both types using `Partial`, `Omit`, and `Readonly`.

**Question 5:** You are building a custom UI notification service. You have a NotificationService class with a method sendAlert(message: string). Inside an HTML button click event handler, you write button.addEventListener('click', service.sendAlert). When the button is clicked, this inside sendAlert evaluates to the HTML button element rather than the NotificationService instance, causing runtime errors when trying to access class properties.

Explain why this loss of context happens with the this keyword in event handlers, and provide two distinct ways to fix this issue (one using arrow functions and one using .bind()).  

#### 

**Question 6:** You are writing a utility function `fetchApiData` that makes an asynchronous HTTP request using the browser `fetch()` API. A junior developer on your team assumes that wrapping `fetch()` in a `try/catch` block will automatically jump to the `catch` block whenever the server returns a `404 Not Found` or `500 Internal Server Error` status code.

Explain why this assumption is incorrect according to the behavior of `fetch()`. Write a TypeScript function `safeFetch<T>(url: string): Promise<T null |>` that correctly checks `response.ok`, throws an error if HTTP fails, and returns parsed JSON data safely.

**Question 7:** Compare Type Aliases (`type`) and Interfaces (`interface`) in TypeScript. Explain two scenario-based reasons when an engineer should prefer using an `interface` over a `type`, and one scenario where a `type` alias is mandatory. 

#### 

**Question 8:** Explain the difference between the Nullish Coalescing operator (`??`) and the Logical OR operator (`||`) when defining fallback default values in TypeScript. Provide a concrete scenario where using `||` instead of `??` leads to unintended application behavior. 

**Question 9:** In Object-Oriented Programming (OOP) with TypeScript, what are the three main access modifiers (`public`, `private`, and `protected`)? Explain how they control property access both at compile-time and when inheriting from a parent class.   

**Question 10:** What are TypeScript Generics (`<T>`), and why are they preferred over using the `any` type when building reusable functions or data structures? 

