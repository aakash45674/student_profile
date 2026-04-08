document.addEventListener("DOMContentLoaded", () => {
    // --- 1. Greeting Message ---
    // Grabs the name from the DOM and alerts a welcome message
    const studentName = document.getElementById("studentName").textContent;
    alert(`Welcome, ${studentName}!`);

    // --- 2. Form Validation ---
    const contactForm = document.getElementById("contactForm");

    contactForm.addEventListener("submit", function(event) {
        // Prevent default submission to validate first
        event.preventDefault();

        // Get input values
        const nameVal = document.getElementById("name").value.trim();
        const classVal = document.getElementById("classInput").value.trim();
        const messageVal = document.getElementById("message").value.trim();

        // Check if any field is empty
        if (nameVal === "" || classVal === "" || messageVal === "") {
            alert("Error: All fields must be filled out before submitting.");
        } else {
            // If valid, show success alert and reset form
            alert("Form submitted successfully!");
            contactForm.reset();
        }
    });

    // --- 3. Bonus: Calculate Average Marks ---
    const markCells = document.querySelectorAll(".mark-value");
    let totalMarks = 0;

    // Loop through table cells and add up the values
    markCells.forEach(cell => {
        totalMarks += parseInt(cell.textContent);
    });

    // Calculate and display the average
    if (markCells.length > 0) {
        const average = (totalMarks / markCells.length).toFixed(2);
        document.querySelector("#averageMarksDisplay span").textContent = average;
    }

    // --- 4. Bonus: Dark Mode Toggle ---
    const darkModeToggle = document.getElementById("darkModeToggle");
    
    darkModeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
    });
});