const dialog = document.getElementById("sheet-dialog");
const image = document.getElementById("enlarged-sheet");
for (const link of document.querySelectorAll("[data-sheet]")) {
  link.addEventListener("click", event => {
    if (!dialog.showModal || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    image.src = link.href;
    image.alt = link.querySelector("img").alt;
    dialog.showModal();
  });
}
document.getElementById("close-sheet").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });