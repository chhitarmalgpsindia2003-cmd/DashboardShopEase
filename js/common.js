const currentUser = JSON.parse(localStorage.getItem("shopease_current_user") || "null");
const nav = document.getElementById("site-nav");
if (nav) {
  nav.innerHTML = `<header class="site-header"><div class="container nav-inner">
    <a class="logo" href="index.html">shop<span>ease.</span></a>
    <nav class="nav-links" id="nav-links"><a href="index.html">Home</a><a href="about.html">About</a><a href="blog.html">Blog</a><a href="contact.html">Contact</a>${currentUser ? '<a href="dashboard.html">Dashboard</a>' : ''}</nav>
    <div class="nav-actions">${currentUser ? `<a class="nav-login" href="dashboard.html">${escapeHTML(currentUser.name.split(' ')[0])}</a><button class="btn btn-outline" id="logout-btn">Logout</button>` : '<a class="nav-login" href="login.html">Login</a><a class="btn" href="register.html">Get started</a>'}<button class="menu-toggle" id="menu-toggle" aria-label="Toggle menu">☰</button></div>
  </div></header>`;
  document.getElementById("menu-toggle").addEventListener("click", () => document.getElementById("nav-links").classList.toggle("open"));
  const logout = document.getElementById("logout-btn");
  if (logout) logout.addEventListener("click", () => { localStorage.removeItem("shopease_current_user"); location.href = "index.html"; });
}
const footer = document.getElementById("site-footer");
if (footer) footer.innerHTML = `<footer class="site-footer"><div class="container footer-inner"><div><a class="logo" href="index.html" style="color:white">shop<span style="color:#b7c8bd">ease.</span></a><p>Everyday discoveries, made simple.</p></div><div class="footer-links"><a href="about.html">About</a><a href="blog.html">Journal</a><a href="contact.html">Contact</a><a href="login.html">Account</a></div><p>© ${new Date().getFullYear()} ShopEase. Demo project.</p></div></footer>`;
function escapeHTML(value) { return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char])); }
