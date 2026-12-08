// using different array methods instead of loops

// Create an array
let watches = ["Fossil", "WD", "MK"];

// 1. push() - Add an element at the end
watches.push("CK");
console.log("After push:", watches);

// 2. pop() - Remove the last element
watches.pop();
console.log("After pop:", watches);

// 3. shift() - Remove the first element
watches.shift();
console.log("After shift:", watches);

// 4. unshift() - Add an element at the beginning
watches.unshift("Fossil");
console.log("After unshift:", watches);

// 5. includes() - Check whether an element exists
console.log("Includes Fossil:", watches.includes("Fossil"));

// 6. indexOf() - Find the position of an element
console.log("Index of WD:", watches.indexOf("WD"));

// 7. join() - Convert array into a string
console.log("Join watches:", watches.join(", "));

// 8. reverse() - Reverse the array
console.log("Reverse watches:", [...watches].reverse());

// 9. sort() - Sort the array alphabetically
console.log("Sorted watches:", [...watches].sort());