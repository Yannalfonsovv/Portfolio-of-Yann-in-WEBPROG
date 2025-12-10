document.getElementById("themeBtn").addEventListener("click", function() {
   
    document.body.classList.toggle("dark-mode");
});

document.getElementById("editJobBtn").addEventListener("click", function() {
 
    let newJobTitle = prompt("Enter your new job title:");

    if (newJobTitle) {
        document.querySelector(".job-title").textContent = newJobTitle;
    }
});
 
const toggleBtn = document.getElementById("toggleSkillsBtn");
const skillsList = document.querySelector(".skills-section dl");

if (!toggleBtn || !skillsList) {
    console.warn("toggle button or skills list missing");
} else {

    toggleBtn.textContent = (getComputedStyle(skillsList).display === "none") ? "Show Skills" : "Hide Skills";

    toggleBtn.addEventListener("click", () => {
        if (getComputedStyle(skillsList).display === "none") {
            skillsList.style.display = "block";
            toggleBtn.textContent = "Hide Skills";
        } else {
            skillsList.style.display = "none";
            toggleBtn.textContent = "Show Skills";
        }
    });
}

const msgBox = document.getElementById("msgBox");
const counter = document.getElementById("counter");

const maxChars = msgBox.getAttribute("maxlength");

msgBox.addEventListener("input", () => {
    const remaining = maxChars - msgBox.value.length;
    counter.textContent = remaining;
});

const form = document.getElementById("messageForm");
const nameField = document.getElementById("nameField");
const emailField = document.getElementById("emailField");

form.addEventListener("submit", function(event) {
    const name = nameField.value.trim();
    const email = emailField.value.trim();

    if (name === "" || email === "") {
        alert("Please fill out both Name and Email fields before sending.");
        event.preventDefault(); 
        return false;
    }

    return true; 
});

const dateDisplay = document.getElementById("dateDisplay");

const today = new Date();

const options = { year: 'numeric', month: 'long', day: 'numeric' };
const formattedDate = today.toLocaleDateString(undefined, options);

dateDisplay.textContent = formattedDate;

const quotes = [
    "Believe you can and you're halfway there.",
    "Success is not final, failure is not fatal: It is the courage to continue that counts.",
    "Don’t watch the clock; do what it does. Keep going.",
    "The harder you work for something, the greater you’ll feel when you achieve it.",
    "Dream it. Wish it. Do it.",
    "Little by little, one travels far."
];

const quoteDisplay = document.getElementById("quoteDisplay");
const newQuoteBtn = document.getElementById("newQuoteBtn");


newQuoteBtn.addEventListener("click", function() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    quoteDisplay.textContent = quotes[randomIndex];
});


