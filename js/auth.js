const registerForm = document.getElementById("register-form");
const loginForm = document.getElementById("login-form");
const message = document.getElementById("auth-message");
const getUsers = () => JSON.parse(localStorage.getItem("shopease_users") || "[]");
if (registerForm) registerForm.addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(registerForm), name = data.get("name").trim(), email = data.get("email").trim().toLowerCase(), password = data.get("password"), confirm = data.get("confirm");
  if (password !== confirm) { message.textContent = "Passwords do not match."; return; }
  const users = getUsers();
  if (users.some(user => user.email === email)) { message.textContent = "This email is already registered. Please login."; return; }
  users.push({name, email, password});
  localStorage.setItem("shopease_users", JSON.stringify(users));
  message.textContent = "Account created successfully! Redirecting to login...";
  registerForm.reset();
  setTimeout(() => location.href = "login.html", 900);
});
if (loginForm) loginForm.addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(loginForm), email = data.get("email").trim().toLowerCase(), password = data.get("password");
  const user = getUsers().find(item => item.email === email && item.password === password);
  if (!user) { message.textContent = "Incorrect email or password. Please try again."; return; }
  localStorage.setItem("shopease_current_user", JSON.stringify({name:user.name,email:user.email}));
  location.href = "dashboard.html";
});
