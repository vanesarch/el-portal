"use strict";

// The panorama map uses the actual camera positions and headings from Blender.
const stops = [
  { id: "arrival", name: "Arrival", position: [23.55, 20.61, 1.6], heading: 1.803216, yaw: 0 },
  { id: "approach", name: "Entrance", position: [18.2502, 19.26, 2.28], heading: 1.140135, yaw: 0 },
  { id: "kitchen", name: "Kitchen", position: [16.2761, 21.1265, 2.254], heading: 1.954257, yaw: 0 },
  { id: "threshold", name: "Living entry", position: [14.8492, 21.6138, 2.238], heading: 2.75352, yaw: 0 },
  { id: "living", name: "Lounge", position: [13.17, 21.05, 2.015], heading: -2.922618, yaw: 0 },
  { id: "lounge", name: "Dining", position: [12.258, 20.84, 2.324], heading: -2.597395, yaw: 0 },
  { id: "garden", name: "Internal garden", position: [16.75, 15.69, 2.15], heading: 2.029534, yaw: 0 },
  { id: "bedroom-primary", name: "Primary bedroom", position: [14.2, 24.68, 2.13], heading: 0.337664, yaw: 0 },
  { id: "bedroom-secondary", name: "Second bedroom", position: [20.16, 15.51, 2.13], heading: -2.047367, yaw: 0 },
  { id: "bathroom", name: "Bathroom", position: [21.17, 16.68, 2.12], heading: 0.383401, yaw: 0 }
];

const viewerElement = document.getElementById("panorama");
const frame = document.getElementById("viewer-frame");
const message = document.getElementById("viewer-message");
const title = document.getElementById("scene-title");
const locationList = document.getElementById("locations");
const counter = document.getElementById("scene-count");
const previous = document.getElementById("previous");
const next = document.getElementById("next");
const zoomIn = document.getElementById("zoom-in");
const zoomOut = document.getElementById("zoom-out");
const reset = document.getElementById("reset-view");
const fullscreen = document.getElementById("fullscreen");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const startFov = () => window.innerWidth <= 610 ? 72 : 100;
let viewer;
let activeIndex = 0;
let useFallback = false;

function createHotspot(element, name) {
  const label = document.createElement("span");
  label.className = "hotspot-label";
  label.textContent = name;
  element.appendChild(label);
  element.title = "Move to " + name;
}

function makeHotspot(origin, destination) {
  const dx = destination.position[0] - origin.position[0];
  const dy = destination.position[1] - origin.position[1];
  const heading = origin.heading;
  const forward = -dx * Math.sin(heading) + dy * Math.cos(heading);
  const right = dx * Math.cos(heading) + dy * Math.sin(heading);
  const yaw = Math.atan2(right, forward) * 180 / Math.PI;
  const pitch = Math.max(-22, Math.min(-8, -Math.atan2(0.75, Math.hypot(dx, dy)) * 180 / Math.PI));

  return {
    pitch, yaw, type: "scene", sceneId: destination.id,
    targetYaw: destination.yaw, targetPitch: -4, targetHfov: startFov(),
    cssClass: "tour-hotspot",
    createTooltipFunc: createHotspot,
    createTooltipArgs: destination.name
  };
}

for (const [index, stop] of stops.entries()) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "location-button";
  button.setAttribute("aria-label", "Explore " + stop.name);
  button.innerHTML = '<img src="assets/previews/' + stop.id + '.webp" alt="" loading="lazy"><span>' + stop.name + '</span>';
  button.addEventListener("click", () => {
    goTo(index);
    frame.scrollIntoView({ block: "start", behavior: reduceMotion ? "auto" : "smooth" });
  });
  locationList.appendChild(button);
}

function updateLocation(index) {
  activeIndex = index;
  title.textContent = stops[index].name;
  counter.textContent = (index + 1) + " / " + stops.length;
  [...locationList.children].forEach((button, i) => {
    button.setAttribute("aria-current", i === index ? "true" : "false");
  });
  previous.disabled = index === 0;
  next.disabled = index === stops.length - 1;
}

function showFallback() {
  useFallback = true;
  if (viewer) {
    try { viewer.destroy(); } catch (error) { console.warn(error); }
    viewer = null;
  }
  viewerElement.replaceChildren();
  const image = document.createElement("img");
  image.className = "viewer-fallback";
  image.alt = "Rendered perspective from " + stops[activeIndex].name;
  image.src = "assets/previews/" + stops[activeIndex].id + ".webp";
  viewerElement.appendChild(image);
  message.textContent = "360° view unavailable. Select a location to explore rendered views.";
  message.hidden = false;
  zoomIn.disabled = zoomOut.disabled = reset.disabled = true;
}

function goTo(index) {
  if (index < 0 || index >= stops.length || index === activeIndex) return;
  updateLocation(index);
  if (useFallback) {
    showFallback();
    return;
  }
  message.textContent = "Loading " + stops[index].name + "…";
  message.hidden = false;
  viewer.loadScene(stops[index].id, -4, stops[index].yaw, startFov());
}

previous.addEventListener("click", () => goTo(activeIndex - 1));
next.addEventListener("click", () => goTo(activeIndex + 1));
zoomIn.addEventListener("click", () => viewer?.setHfov(Math.max(55, viewer.getHfov() - 12), reduceMotion ? 0 : 250));
zoomOut.addEventListener("click", () => viewer?.setHfov(Math.min(120, viewer.getHfov() + 12), reduceMotion ? 0 : 250));
reset.addEventListener("click", () => viewer?.lookAt(-4, stops[activeIndex].yaw, startFov(), reduceMotion ? 0 : 350));

fullscreen.addEventListener("click", async () => {
  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else if (frame.requestFullscreen) {
      await frame.requestFullscreen();
    }
  } catch (error) {
    console.warn("Full screen is unavailable.", error);
  }
});
if (!frame.requestFullscreen) fullscreen.hidden = true;
document.addEventListener("fullscreenchange", () => {
  const isFull = document.fullscreenElement === frame;
  fullscreen.setAttribute("aria-label", isFull ? "Exit full screen" : "Enter full screen");
  fullscreen.title = isFull ? "Exit full screen" : "Full screen";
  viewer?.resize();
});

updateLocation(0);
const scenes = Object.fromEntries(stops.map(stop => {
  const neighborIds = {
    arrival: ["approach"], approach: ["arrival", "kitchen"], kitchen: ["approach", "threshold"],
    threshold: ["kitchen", "living"], living: ["threshold", "lounge"], lounge: ["living", "garden"],
    garden: ["lounge", "bedroom-secondary"], "bedroom-secondary": ["garden", "bathroom"], bathroom: ["bedroom-secondary"]
  }[stop.id] || [];
  const neighbors = neighborIds.map(id => stops.find(item => item.id === id)).filter(Boolean);
  return [stop.id, {
    type: "equirectangular",
    panorama: "assets/panoramas/" + stop.id + ".jpg",
    yaw: stop.yaw, pitch: -4, hfov: startFov(),
    hotSpots: neighbors.map(neighbor => makeHotspot(stop, neighbor))
  }];
}));

try {
  viewerElement.replaceChildren();
  viewer = pannellum.viewer("panorama", {
    default: {
      firstScene: "arrival",
      autoLoad: true,
      showControls: false,
      showFullscreenCtrl: false,
      showZoomCtrl: false,
      mouseZoom: true,
      minHfov: 55,
      maxHfov: 120,
      sceneFadeDuration: reduceMotion ? 0 : 380,
      compass: false
    },
    scenes
  });
  viewer.on("load", () => { message.hidden = true; });
  viewer.on("scenechange", id => {
    const index = stops.findIndex(stop => stop.id === id);
    if (index !== -1) updateLocation(index);
  });
  viewer.on("error", () => showFallback());
} catch (error) {
  console.warn("Could not initialise the 360° viewer:", error);
  showFallback();
}
