const dialog = document.getElementById("article-dialog");
document.querySelectorAll(".read-more").forEach(button => button.addEventListener("click", () => {
  document.getElementById("dialog-title").textContent = button.dataset.title;
  document.getElementById("dialog-text").textContent = button.dataset.text;
  dialog.showModal();
}));
document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
