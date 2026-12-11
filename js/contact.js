const form = document.getElementById("contact-form");
form.addEventListener("submit", event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  const messages = JSON.parse(localStorage.getItem("shopease_messages") || "[]");
  messages.push({...data, createdAt:new Date().toISOString()});
  localStorage.setItem("shopease_messages", JSON.stringify(messages));
  document.getElementById("contact-message").textContent = "Thanks! Your message has been saved successfully.";
  form.reset();
});
