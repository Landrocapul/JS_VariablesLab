/**
 * Full Name: Landro Capul
 * Section: IT-101
 * Date: October 7, 2025
 * Description: This script displays student information on a webpage and logs data types in the console.
 */

// Declare variables with different data types
let studentName = "Landro Capul";            // String
let age = 22;                            // Number
let isEnrolled = true;                   // Boolean
let subjects = ["Web Dev", "Mobile Dev", "Database Advance"]; // Array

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

// Button interaction to toggle additional info visibility
document.getElementById("toggleBtn").addEventListener("click", function() {
    let additionalInfo = document.getElementById("additionalInfo");
    let button = document.getElementById("toggleBtn");
    
    if (additionalInfo.style.display === "none") {
        additionalInfo.style.display = "block";
        button.textContent = "Show Less Info";
    } else {
        additionalInfo.style.display = "none";
        button.textContent = "Show More Info";
    }
});
