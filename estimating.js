const table = document.querySelector(".estimate-table");
const filters = document.querySelector(".estimate-filters");
const selectVisible = document.getElementById("estimate-select-visible");
const exportButton = document.getElementById("estimate-export");
const total = document.getElementById("estimate-total");
const typeTotal = document.getElementById("estimate-type-total");
const systemTotals = document.querySelectorAll("[data-total-system]");
const number = new Intl.NumberFormat("en-AU");

const rows = Array.from(table.querySelectorAll("tr[data-system]"), (row) => {
  const sourceButton = row.querySelector(".estimate-source-button");
  const detail = document.getElementById(sourceButton.getAttribute("aria-controls"));
  const checkbox = row.querySelector("input");
  const name = row.querySelector("th strong").textContent;
  const specification = row.querySelector("th small").textContent;

  sourceButton.addEventListener("click", () => {
    detail.hidden = !detail.hidden;
    sourceButton.setAttribute("aria-expanded", String(!detail.hidden));
    const action = detail.hidden ? "Show" : "Hide";
    sourceButton.setAttribute("aria-label", action + " source for " + name.toLowerCase() + ", " + specification);
  });
  checkbox.addEventListener("change", updateSummary);
  sourceButton.hidden = checkbox.hidden = false;

  return {
    row, checkbox, sourceButton, detail, name, specification,
    quantity: Number(row.querySelector("data").value),
    system: row.dataset.system,
    systemName: row.querySelector(".estimate-system").textContent,
    tag: row.dataset.tag,
    rule: detail.querySelector("p").textContent,
  };
});

function updateSummary() {
  const selected = rows.filter(({checkbox}) => checkbox.checked);
  const visible = rows.filter(({row}) => !row.hidden);
  const visibleSelected = visible.filter(({checkbox}) => checkbox.checked).length;
  selectVisible.checked = visibleSelected === visible.length;
  selectVisible.indeterminate = visibleSelected > 0 && visibleSelected < visible.length;

  const quantities = { structure: 0, envelope: 0, floors: 0 };
  for (const {system, quantity} of selected) quantities[system] += quantity;
  for (const item of systemTotals) item.textContent = number.format(quantities[item.dataset.totalSystem]);
  total.textContent = number.format(quantities.structure + quantities.envelope + quantities.floors);
  typeTotal.textContent = selected.length + " of " + rows.length + " element types selected";
  exportButton.disabled = selected.length === 0;
}

filters.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button || button.getAttribute("aria-pressed") === "true") return;
  filters.querySelector('[aria-pressed="true"]').setAttribute("aria-pressed", "false");
  button.setAttribute("aria-pressed", "true");
  const filter = button.dataset.system;
  for (const {row, sourceButton, detail, system} of rows) {
    row.hidden = filter !== "all" && filter !== system;
    detail.hidden = row.hidden || sourceButton.getAttribute("aria-expanded") === "false";
  }
  updateSummary();
});

selectVisible.addEventListener("change", () => {
  for (const {row, checkbox} of rows) {
    if (!row.hidden) checkbox.checked = selectVisible.checked;
  }
  updateSummary();
});

exportButton.addEventListener("click", () => {
  const records = [["Element", "Specification", "System", "Quantity", "Unit", "SketchUp tag", "Counting rule"]];
  for (const item of rows) {
    if (item.checkbox.checked) {
      records.push([item.name, item.specification, item.systemName, item.quantity, "ea", item.tag, item.rule]);
    }
  }
  const csv = records.map((record) => record.map((value) => '"' + String(value).replace(/"/g, '""') + '"').join(",")).join("\r\n");
  const file = new Blob(["\uFEFF", csv, "\r\n"], { type: "text/csv;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = "casa-aguila-mora-rv12-quantity-takeoff.csv";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
});

selectVisible.hidden = filters.hidden = exportButton.hidden = false;
updateSummary();
