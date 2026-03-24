let isLogin = true;

function toggleForm() {
  isLogin = !isLogin;

  document.getElementById("formTitle").innerText = isLogin ? "Login" : "Sign Up";
  document.querySelector("button").innerText = isLogin ? "Login" : "Sign Up";
  document.getElementById("toggleText").innerHTML = isLogin
    ? `Don't have an account? <span onclick="toggleForm()">Sign Up</span>`
    : `Already have an account? <span onclick="toggleForm()">Login</span>`;
}

function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  let users = JSON.parse(localStorage.getItem("users")) || {};

  if (isLogin) {
    // LOGIN
    if (users[username] && users[username] === password) {
      localStorage.setItem("loggedInUser", username);
      alert("Login successful!");
      window.location.href = "index.html"; // redirect to to-do page
    } else {
      alert("Invalid username or password");
    }
  } else {
    // SIGN UP
    if (users[username]) {
      alert("User already exists!");
    } else {
      users[username] = password;
      localStorage.setItem("users", JSON.stringify(users));
      alert("Account created! Now login.");
      toggleForm();
    }
  }
}