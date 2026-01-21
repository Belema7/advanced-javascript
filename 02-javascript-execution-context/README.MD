# JavaScript Execution Context

This section explains how JavaScript code is executed internally using
**Execution Contexts**, **Memory Creation**, and the **Call Stack**.

Understanding execution context is critical for mastering JavaScript behavior,
especially concepts like hoisting, scope, and `this`.

---

## What is an Execution Context?

An **Execution Context** is an abstract environment where JavaScript code is
evaluated and executed.

Every time JavaScript runs code, it does so inside an execution context.

There are three main types:
1. Global Execution Context (GEC)
2. Function Execution Context (FEC)
3. Eval Execution Context (rarely used)

---

## 1️⃣ Global Execution Context (GEC)

The **Global Execution Context** is created first, before any code is executed.

Example:
```js
var name1 = "John";

const greeting1 = () => {
    console.log(`Hello, ${this.name}`);
};


Creation Phase (Memory Creation Phase)
During this phase:
Memory is allocated
No code is executed

What happens:
name1 → declared and initialized with undefined
greeting1 → function reference stored in memory
this → points to the global object (window in browser)

Execution Phase
During this phase:
Code is executed line by line
Variables get their actual values

What happens:
name1 → assigned value "John"

2️⃣ Function Execution Context (FEC)

A Function Execution Context is created every time a function is invoked.

Example:
var name2 = "Tom";

const greeting2 = () => {
    console.log(`Hello, ${this.name}`);
};

greeting2();

Creation Phase
When greeting2() is called:
A new execution context is created
Memory is allocated for:
Local variables
Function arguments
this keyword

⚠️ Important:
Arrow functions do not have their own this
this is inherited from the surrounding scope (lexical this)

So here:
this.name
refers to the global object’s name, not a local one.

Execution Phase
The function body is executed
console.log runs
After execution, the function execution context is removed from the call stack



Call Stack (Execution Order)
JavaScript uses a Call Stack to manage execution contexts.
Execution order:
Global Execution Context is pushed onto the stack
Function Execution Context is pushed when a function is called
Function context is popped after execution
Global context remains until program ends

Memory Management: Stack vs Heap
Stack
Stores execution contexts
Stores primitive values
Follows Last In, First Out (LIFO)

Heap
Stores objects and functions
Used for dynamic memory allocation
Example:
let user = {
    name: "Alice"
};
user reference → stored in stack
Object { name: "Alice" } → stored in heap


