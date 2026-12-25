const projects = {
  "el-portal": {
    name: "El Portal Multifamily",
    model: "assets/models/el-portal-exterior.glb?v=maqueta-materials",
    poster: "assets/models/el-portal-exterior.webp?v=maqueta-materials",
    orbit: "45deg 55deg",
    description: "Four residences framed as a textured architectural scale model, with paved paths, planted gardens and outdoor seating.",
    viewAspect: "4 / 3",
    views: [
      { src: "assets/models/views/el-portal/overview.webp", title: "Overall site composition", detail: "Axonometric", alt: "Rendered scale model showing all four residences and their central courtyard" },
      { src: "assets/models/views/el-portal/rear.webp", title: "Opposite site perspective", detail: "Axonometric", alt: "Reverse exterior view of the four residences and their roof forms" },
      { src: "assets/models/views/el-portal/courtyard.webp", title: "Shared courtyard", detail: "Paving and landscape", alt: "Closer view of the residences around the paved shared courtyard and planted gardens" },
      { src: "assets/models/views/el-portal/residence.webp", title: "Entrance and canopy", detail: "Façade study", alt: "Closer external view of a residence showing the entrance and canopy" },
      { src: "assets/models/views/el-portal/facade.webp", title: "External envelope", detail: "Façade detail", alt: "Closer study of the residence roof, exterior wall openings and timber screens" },
      { src: "assets/models/views/el-portal/landscape.webp", title: "Planted garden and seating", detail: "Landscape detail", alt: "Detailed scale model of timber benches, paving, miniature trees and planting enclosed by timber screens" }
    ]
  },
  "aguila-mora": {
    name: "Casa Águila Mora",
    model: "assets/models/aguila-mora.glb",
    poster: "assets/models/aguila-mora.webp",
    orbit: "45deg 55deg",
    description: "A study of the building’s exterior massing, screened façades and structural composition.",
    viewAspect: "1",
    views: [
      { src: "assets/models/views/aguila-mora/overview.webp", title: "Overall model", detail: "Axonometric", alt: "Rendered architectural scale model of Casa Águila Mora showing its complete form" },
      { src: "assets/models/views/aguila-mora/longitudinal.webp", title: "Longitudinal façade", detail: "Exterior perspective", alt: "Architectural scale model viewed along the longitudinal façade" },
      { src: "assets/models/views/aguila-mora/rear.webp", title: "Rear perspective", detail: "Axonometric", alt: "Architectural scale model from the reverse exterior angle" },
      { src: "assets/models/views/aguila-mora/terrace.webp", title: "Terrace and structure", detail: "Exterior detail", alt: "Close-up of the terrace, columns, and external frame of Casa Águila Mora" },
      { src: "assets/models/views/aguila-mora/screens.webp", title: "Perforated screens", detail: "Material detail", alt: "Detailed exterior view of the wooden perforated façade screens" }
    ]
  },
  "casa-patio": {
    "name": "Casa Patio",
    "model": "assets/models/casa-patio.glb",
    "poster": "assets/models/casa-patio.webp",
    "orbit": "135deg 53deg",
    "description": "A single-storey home arranged around a planted courtyard, presented as a scale model in ivory, warm stone and timber.",
    "viewAspect": "4 / 3",
    "views": [
      {
        "src": "assets/models/views/casa-patio/overview.webp",
        "title": "Overall composition",
        "detail": "Axonometric",
        "alt": "Complete Casa Patio model with four roof planes around the central courtyard, exterior terrace and layered display base"
      },
      {
        "src": "assets/models/views/casa-patio/rear.webp",
        "title": "Opposite perspective",
        "detail": "Axonometric",
        "alt": "Casa Patio seen from the opposite corner, showing exterior walls, projecting roofs and planting"
      },
      {
        "src": "assets/models/views/casa-patio/courtyard.webp",
        "title": "Central courtyard",
        "detail": "Courtyard and planting",
        "alt": "Overhead detail of the open central courtyard with paving, planting, miniature tree and timber bench"
      },
      {
        "src": "assets/models/views/casa-patio/terrace.webp",
        "title": "Terrace and entrance",
        "detail": "Exterior composition",
        "alt": "Exterior terrace and entrance with the original seating, paving and glazed façade"
      },
      {
        "src": "assets/models/views/casa-patio/screens.webp",
        "title": "Screens and eaves",
        "detail": "Material detail",
        "alt": "Close view of the perforated masonry screens and exposed timber at the roof edge"
      },
      {
        "src": "assets/models/views/casa-patio/gallery.webp",
        "title": "Courtyard gallery",
        "detail": "Glazing and timber",
        "alt": "View across the central patio towards the timber gallery and warmly lit glazed walls"
      }
    ]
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

const gallery = document.getElementById("model-gallery");
const gallerySection = document.getElementById("rendered-views");
const galleryLink = document.getElementById("rendered-views-link");
const imageDialog = document.getElementById("model-image-dialog");
const dialogPicture = document.getElementById("image-dialog-picture");
const dialogTitle = document.getElementById("image-dialog-title");
const dialogCounter = document.getElementById("image-dialog-counter");
const dialogProject = document.getElementById("image-dialog-project");
let galleryProject = null;
let activeImage = 0;
let galleryTrigger = null;

function renderGallery(id) {
  if (galleryProject === id) return;
  galleryProject = id;
  const project = projects[id];
  const views = project.views || [];
  gallerySection.hidden = galleryLink.hidden = views.length === 0;
  gallery.style.setProperty("--view-aspect", project.viewAspect || "1");
  gallery.replaceChildren();

  views.forEach((view, index) => {
    const figure = document.createElement("figure");
    figure.className = "model-gallery-card";

    const button = document.createElement("button");
    button.type = "button";
    button.className = "model-gallery-trigger";
    button.setAttribute("aria-label", "Enlarge " + view.title);
    const image = document.createElement("img");
    image.src = view.src;
    image.alt = view.alt;
    image.loading = "lazy";
    image.decoding = "async";
    const icon = document.createElement("span");
    icon.className = "view-enlarge";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = "↗";
    button.append(image, icon);
    button.addEventListener("click", () => {
      galleryTrigger = button;
      showImage(index);
      if (typeof imageDialog.showModal === "function") imageDialog.showModal();
      else window.open(view.src, "_blank", "noopener");
    });

    const caption = document.createElement("figcaption");
    caption.textContent = view.title;
    const detail = document.createElement("span");
    detail.textContent = view.detail;
    caption.appendChild(detail);
    figure.append(button, caption);
    gallery.appendChild(figure);
  });
}

function showImage(index) {
  const project = projects[galleryProject];
  const views = project.views;
  activeImage = (index + views.length) % views.length;
  const view = views[activeImage];
  dialogPicture.src = view.src;
  dialogPicture.alt = view.alt;
  dialogTitle.textContent = view.title;
  dialogProject.textContent = project.name;
  dialogCounter.textContent = (activeImage + 1) + " / " + views.length;
}

document.getElementById("image-dialog-previous").addEventListener("click", () => showImage(activeImage - 1));
document.getElementById("image-dialog-next").addEventListener("click", () => showImage(activeImage + 1));
document.getElementById("image-dialog-close").addEventListener("click", () => imageDialog.close());
imageDialog.addEventListener("keydown", event => {
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    showImage(activeImage + (event.key === "ArrowLeft" ? -1 : 1));
  }
});
imageDialog.addEventListener("click", event => {
  if (event.target === imageDialog) imageDialog.close();
});
imageDialog.addEventListener("close", () => galleryTrigger?.focus());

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
  container.dataset.project = id;
  for (const button of buttons) {
    button.setAttribute("aria-pressed", String(button.dataset.project === id));
  }
  projectTitle.textContent = project.name;
  renderGallery(id);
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
renderGallery(Object.hasOwn(projects, requested) ? requested : "el-portal");
customElements.whenDefined("model-viewer").then(() => {
  selectProject(Object.hasOwn(projects, requested) ? requested : "el-portal", false);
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
