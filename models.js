const projects = {
  "el-portal": {
    name: "El Portal Multifamily",
    model: "assets/models/el-portal-exterior.glb",
    poster: "assets/models/el-portal-exterior.webp",
    orbit: "45deg 55deg",
    description: "Four residences and their exterior envelope, shared site and roof forms."
  },
  "aguila-mora": {
    name: "Casa Águila Mora",
    model: "assets/models/aguila-mora.glb",
    poster: "assets/models/aguila-mora.webp",
    orbit: "45deg 55deg",
    description: "A study of the building’s exterior massing, screened façades and structural composition."
  }
};

const model = document.getElementById("building-model");
const container = model.closest(".model-frame");
const message = document.getElementById("model-message");
const buttons = [...document.querySelectorAll(".exterior-project")];
const projectTitle = document.getElementById("exterior-project-title");
const projectDescription = document.getElementById("exterior-project-description");
const viewerTitle = document.getElementById("exterior-viewer-title");
let selected = "el-portal";

function resetView() {
  model.cameraTarget = "auto auto auto";
  const distance = window.matchMedia("(max-width: 700px)").matches ? "105%" : "90%";
  model.cameraOrbit = projects[selected].orbit + " " + distance;
  model.fieldOfView = "30deg";
  model.jumpCameraToGoal?.();
}

function selectProject(id, updateAddress = true) {
  if (!projects[id]) return;
  selected = id;
  const project = projects[id];
  for (const button of buttons) {
    button.setAttribute("aria-pressed", String(button.dataset.project === id));
  }
  projectTitle.textContent = project.name;
  projectDescription.textContent = project.description;
  viewerTitle.textContent = project.name;
  document.getElementById("related-model-work").hidden = id !== "el-portal";
  model.alt = "Interactive exterior architectural model of " + project.name;
  if (model.src !== project.model) {
    message.textContent = "Loading exterior model…";
    message.hidden = false;
    model.poster = project.poster;
    model.src = project.model;
  }
  resetView();
  if (updateAddress) {
    const address = new URL(location.href);
    address.searchParams.set("project", id);
    history.replaceState(null, "", address);
  }
}

for (const button of buttons) {
  button.addEventListener("click", () => selectProject(button.dataset.project));
}

model.addEventListener("load", () => {
  message.hidden = true;
  resetView();
});
model.addEventListener("error", () => {
  message.textContent = "Interactive model unavailable. The rendered exterior preview is still visible.";
  message.hidden = false;
});

document.getElementById("model-reset").addEventListener("click", resetView);
function rotateBy(angle) {
  if (!model.loaded) return;
  const orbit = model.getCameraOrbit();
  model.cameraOrbit = (orbit.theta * 180 / Math.PI + angle) + "deg " + orbit.phi * 180 / Math.PI + "deg " + orbit.radius + "m";
}
document.getElementById("model-left").addEventListener("click", () => rotateBy(-90));
document.getElementById("model-right").addEventListener("click", () => rotateBy(90));

const requested = new URLSearchParams(location.search).get("project");
customElements.whenDefined("model-viewer").then(() => {
  selectProject(projects[requested] ? requested : "el-portal", false);
});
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
