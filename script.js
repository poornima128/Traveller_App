function register() {
  fetch("http://localhost:3000/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: document.getElementById("username").value,
      email: document.getElementById("email").value,
      password: document.getElementById("password").value
    })
  })
  .then(res => res.json())
  .then(data => alert(data.message))
  .catch(() => alert("Register error"));
}

function login() {
  fetch("http://localhost:3000/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: document.getElementById("loginEmail").value,
      password: document.getElementById("loginPassword").value
    })
  })
  .then(res => res.json())
  .then(data => {
    if (data.message === "Login successful") {
      window.location.href = "home.html";
    } else {
      alert(data.message);
    }
  })
  .catch(() => alert("Login error"));
}
function loginSuccess() {
  window.location.href = "/home";
}
window.location.href = "/login";
