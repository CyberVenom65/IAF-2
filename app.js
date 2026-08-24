const nodes = document.getElementById("nodes");
const timeline = document.getElementById("timeline");
const searchInput = document.getElementById("searchInput");
const periodFilter = document.getElementById("periodFilter");
const stats = document.getElementById("stats");
const aboutDialog = document.getElementById("aboutDialog");
const detailDialog = document.createElement("dialog");
detailDialog.className = "detail-dialog";
document.body.appendChild(detailDialog);
const map = L.map("map", { minZoom: 4, maxZoom: 8, zoomControl: true }).setView([22.5, 80.9], 5);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "&copy; OpenStreetMap contributors" }).addTo(map);
const markerLayer = L.layerGroup().addTo(map);
const markerIndex = new Map();

const periods = [...new Set(ART_LOCATIONS.map((location) => location.period))].sort();
periods.forEach((period) => {
  const option = document.createElement("option");
  option.value = period;
  option.textContent = period;
  periodFilter.appendChild(option);
});

let filteredLocations = [...ART_LOCATIONS];
let selectedId = ART_LOCATIONS[0].id;

function normalize(value) {
  return value.toLowerCase().trim();
}

function renderMarkers() {
  markerLayer.clearLayers();
  markerIndex.clear();
  filteredLocations.forEach((location, index) => {
    const marker = L.circleMarker([location.lat, location.lng], { radius: 8, color: "#172421", weight: 2, fillColor: "#d14932", fillOpacity: 1 });
    marker.bindTooltip(location.name, { direction: "top", offset: [0, -7] });
    marker.on("click", () => openDetail(location));
    marker.addTo(markerLayer);
    markerIndex.set(location.id, marker);
  });
  stats.textContent = `Showing ${filteredLocations.length} of ${ART_LOCATIONS.length} places`;
}

function renderTimeline() {
  timeline.innerHTML = "";
  [...ART_LOCATIONS]
    .sort((a, b) => a.lat - b.lat)
    .forEach((location) => {
      const item = document.createElement("button");
      item.type = "button";
      item.className = "time-item";
      item.innerHTML = `<span class="time-year">${location.years}</span><strong>${location.name}</strong><span>${location.movement}</span>`;
      item.addEventListener("click", () => openDetail(location));
      timeline.appendChild(item);
    });
}

function openDetail(location) {
  selectedId = location.id;
  renderMarkers();
  detailDialog.innerHTML = `
    <button class="dialog-close" type="button" aria-label="Close location note">×</button>
    <div class="detail-image-wrap">${location.image ? `<img src="${location.image}" alt="${location.name}" />` : ""}<span class="detail-index">${String(ART_LOCATIONS.indexOf(location) + 1).padStart(2, "0")}</span></div>
    <div class="detail-content">
      <p class="section-number">FIELD NOTE / ${location.period}</p>
      <h2>${location.name}</h2>
      <p class="detail-location">${location.city} <span>·</span> ${location.years}</p>
      <p class="detail-description">${location.description}</p>
      <div class="detail-rule"></div>
      <p class="detail-kicker">${location.movement}</p>
      <p class="detail-context">${location.movementContext}</p>
      <h3>Names & works</h3>
      <ul>${location.artistsWorks.map((entry) => `<li>${entry}</li>`).join("")}</ul>
      <p class="detail-history">${location.history}</p>
      <p class="source-note">Image: ${location.imageCredit}</p>
    </div>`;
  detailDialog.querySelector(".dialog-close").addEventListener("click", () => detailDialog.close());
  detailDialog.showModal();
  const marker = markerIndex.get(location.id);
  if (marker) marker.openTooltip();
}

function applyFilters() {
  const query = normalize(searchInput.value || "");
  const period = periodFilter.value;
  filteredLocations = ART_LOCATIONS.filter((location) => {
    const searchable = normalize([location.name, location.city, location.movement, location.description, ...location.artistsWorks].join(" "));
    return (!query || searchable.includes(query)) && (period === "all" || location.period === period);
  });
  if (!filteredLocations.some((location) => location.id === selectedId)) {
    selectedId = filteredLocations[0]?.id || "";
  }
  renderMarkers();
  if (filteredLocations.length) map.fitBounds(L.latLngBounds(filteredLocations.map((location) => [location.lat, location.lng])), { padding: [30, 30], maxZoom: 6 });
}

document.getElementById("aboutButton").addEventListener("click", () => aboutDialog.showModal());
document.getElementById("closeDialog").addEventListener("click", () => aboutDialog.close());
searchInput.addEventListener("input", applyFilters);
periodFilter.addEventListener("change", applyFilters);
renderTimeline();
renderMarkers();
