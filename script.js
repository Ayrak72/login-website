document.getElementById("loginForm").addEventListener("submit", function(event) {
  event.preventDefault(); // prevent form from refreshing page

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  document.getElementById("showPassword").addEventListener("change", function () {
  const passwordInput = document.getElementById("password");
  passwordInput.type = this.checked ? "text" : "password";
});

  // Dummy credentials (for testing only)
  const validUsername = "Ayrak";
  const validPassword = "123456";

  const message = document.getElementById("message");

  if (username === validUsername && password === validPassword) {
    message.style.color = "green";
    message.textContent = "Login successful!";
    // You can redirect to another page here
    // window.location.href = "dashboard.html";
  } else {
    message.style.color = "red";
    message.textContent = "Invalid username or password.";
  }
});
