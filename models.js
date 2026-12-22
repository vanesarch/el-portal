const model = document.getElementById("building-model");
const container = model.closest(".model-frame");
const variants = [...document.querySelectorAll(".model-option")];
const message = document.getElementById("model-message");
const setDefaultView = () => {
  model.cameraOrbit = "140deg 60deg auto";
  model.fieldOfView = "30deg";
  model.jumpCameraToGoal?.();
};
for (const option of variants) {
  option.addEventListener("click", () => {
    if (option.getAttribute("aria-pressed") === "true") return;
    for (const button of variants) button.setAttribute("aria-pressed", String(button === option));
    message.textContent = "Loading model…";
    message.hidden = false;
    model.poster = option.dataset.poster;
    model.src = option.dataset.model;
    setDefaultView();
  });
}
model.addEventListener("load", () => { message.hidden = true; });
model.addEventListener("error", () => { message.textContent = "Interactive model unavailable. The preview is still visible."; message.hidden = false; });
document.getElementById("model-reset").addEventListener("click", setDefaultView);
const fullscreenButton = document.getElementById("model-fullscreen");
if (!container.requestFullscreen) fullscreenButton.hidden = true;
fullscreenButton.addEventListener("click", async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await container.requestFullscreen();
  } catch (error) { console.warn("Full screen unavailable", error); }
});
document.addEventListener("fullscreenchange", () => {
  fullscreenButton.setAttribute("aria-label", document.fullscreenElement ? "Exit full screen" : "Expand model viewer");
});
