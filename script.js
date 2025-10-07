/**
 * Full Name: John Doe
 * Section: IT-101
 * Date: October 7, 2025
 * Description: This script displays student information on a webpage and logs data types in the console.
 */

// Declare variables with different data types
let studentName = "John Doe";            // String
let age = 20;                            // Number
let isEnrolled = true;                   // Boolean
let subjects = ["Math", "Science", "IT"]; // Array

// Display values dynamically on the webpage using DOM manipulation
document.getElementById("name").textContent = studentName;
document.getElementById("age").textContent = age;
document.getElementById("enrolled").textContent = isEnrolled ? "Yes" : "No";
document.getElementById("subjects").textContent = subjects.join(", ");

// Log the data types of each variable in the console
console.log("Data Types:");
console.log("studentName:", typeof studentName); // string
console.log("age:", typeof age);                 // number
console.log("isEnrolled:", typeof isEnrolled);   // boolean
console.log("subjects:", typeof subjects);       // object (arrays are objects in JS)
