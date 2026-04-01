// 1. Welcome message when page loads
window.onload = function () {
    alert("Welcome to Winzon Community 🎉");
};


// 2. Button click interaction
const button = document.querySelector("button");

button.addEventListener("click", function (e) {
    e.preventDefault(); // stop form from refreshing

    alert("Form submitted successfully ✅");
});


// 3. Simple form validation
button.addEventListener("click", function () {
    const firstName = document.querySelector('input[name="fname"]').value;

    if (firstName === "") {
        alert("Please enter your first name ❗");
    }
});


// 4. Highlight table row when clicked
const rows = document.querySelectorAll("table tr");

rows.forEach(row => {
    row.addEventListener("click", function () {
        this.style.backgroundColor = "#d1ffd1";
    });
});