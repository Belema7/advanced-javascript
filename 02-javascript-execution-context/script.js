// Global Execution Context (GEC)
var name1 = "John";

const greeting1 = () => {
    console.log(`Hello, ${this.name}`)
}




// Function Execution Context (FEC)
var name2 = "Tom";

const greeting2 = () => {
    console.log(`Hello, ${this.name}`)
}
// call function
greeting2()