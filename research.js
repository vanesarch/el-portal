const figureDialog = document.querySelector(".figure-dialog");
const figureTitle = figureDialog.querySelector("h2");
const figureImage = figureDialog.querySelector("img");
const originalImage = figureDialog.querySelector(".dialog-original");

function enlargeFigure(event) {
  if (event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
    return;
  }

  const link = event.currentTarget;
  event.preventDefault();
  figureTitle.textContent = link.dataset.enlarge;
  figureImage.alt = link.querySelector("img").alt;
  figureImage.src = link.href;
  originalImage.href = link.href;
  figureDialog.showModal();
}

if (typeof figureDialog.showModal === "function") {
  document.querySelectorAll("[data-enlarge]").forEach((link) => {
    link.addEventListener("click", enlargeFigure);
  });
}
