// Example: Show alerts when clicking buttons
document.getElementById("searchBtn").addEventListener("click", function() {
    let query = document.getElementById("searchBox").value;
    if(query.trim() === "") {
        alert("Please type something to search!");
    } else {
        alert("Searching for: " + query);
    }
});

document.getElementById("joinBtn").addEventListener("click", function() {
    alert("Thank you for joining us! 🎉");
});

document.getElementById("loginBtn").addEventListener("click", function() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if(email === "" || password === "") {
        alert("Please fill in all fields!");
    } else {
        alert("Login successful for " + email);
    }
});
