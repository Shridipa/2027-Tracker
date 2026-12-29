const MONTHS = [
  { full: "January", short: "JAN" }, { full: "February", short: "FEB" },
  { full: "March", short: "MAR" }, { full: "April", short: "APR" },
  { full: "May", short: "MAY" }, { full: "June", short: "JUN" },
  { full: "July", short: "JUL" }, { full: "August", short: "AUG" },
  { full: "September", short: "SEP" }, { full: "October", short: "OCT" },
  { full: "November", short: "NOV" }, { full: "December", short: "DEC" }
];

const STORAGE_KEY = "year-in-motion-2027";
const $ = (selector) => document.querySelector(selector);
const NS = "http://www.w3.org/2000/svg";

function makeExamples() {
  return {
    examples: true,
    resolutions: [
      { id: "sample-run", name: "Run a 10K", why: "I love how clear my head feels after a run.", emblem: "runner" },
      { id: "sample-books", name: "Read 12 books", why: "Make a little more space for stories.", emblem: "books" },
      { id: "sample-app", name: "Build my first app", why: "Turn one curious idea into something real.", emblem: "sprout" }
    ],
    checkins: {
      "sample-run": {
        "2027-01": { status: "on-track", reflection: "Three easy runs to get started." },
        "2027-02": { status: "done", reflection: "My first 10K felt like a big finish." }
      },
      "sample-books": {
        "2027-01": { status: "on-track", reflection: "One book down, another on the nightstand." }
      }
    }
  };
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && Array.isArray(saved.resolutions) && saved.checkins && typeof saved.checkins === "object") {
      return { examples: Boolean(saved.examples), resolutions: saved.resolutions, checkins: saved.checkins, dailyLogs: saved.dailyLogs && typeof saved.dailyLogs === "object" ? saved.dailyLogs : {} };
    }
  } catch {}
  return makeExamples();
}

let state = loadState();
if (!state.dailyLogs) state.dailyLogs = {};
let screen = "year";
let editingId = null;
let selectedResolutionId = state.resolutions[0]?.id || "";
let selectedCheckin = { resolutionId: state.resolutions[0]?.id || "", month: "2027-01" };
let deletedResolution = null;
let clearIsOpen = false;
let searchWords = "";

const yearScreen = $("#yearScreen");
const yearAside = $("#yearAside");
const checkinScreen = $("#checkinScreen");
const manageScreen = $("#manageScreen");
const reflectionsScreen = $("#reflectionsScreen");
const insightsScreen = $("#insightsScreen");

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

function setUserOwned() {
  state.examples = false;
  saveState();
}

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function svgNode(tag, attributes = {}) {
  const node = document.createElementNS(NS, tag);
  Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, value));
  return node;
}

function makeEmblem(type) {
  const svg = svgNode("svg", { viewBox: "0 0 64 64", "aria-hidden": "true" });
  const ink = "#2b1d4a";
  svg.append(svgNode("circle", { cx: "32", cy: "32", r: "29", fill: "#fff6e2" }));

  if (type === "runner") {
    svg.append(
      svgNode("circle", { cx: "39", cy: "15", r: "5", fill: "#ffd36b", stroke: ink, "stroke-width": "2" }),
      svgNode("path", { d: "m35 22-9 9 9 6 7-8 6 4m-14 4-9 11-9 3m18-14 6 12 10 3M27 30l-10 3-5 8", fill: "none", stroke: ink, "stroke-width": "4", "stroke-linecap": "round", "stroke-linejoin": "round" }),
      svgNode("path", { d: "M13 51h9m27 2h7", fill: "none", stroke: "#d62f3c", "stroke-width": "3", "stroke-linecap": "round" })
    );
  } else if (type === "books") {
    svg.append(
      svgNode("path", { d: "M12 42h39v9H12z", fill: "#ffb27a", stroke: ink, "stroke-width": "2" }),
      svgNode("path", { d: "M16 31h35v9H16z", fill: "#ffd36b", stroke: ink, "stroke-width": "2" }),
      svgNode("path", { d: "M13 20h35v9H13z", fill: "#8f7bff", stroke: ink, "stroke-width": "2" }),
      svgNode("path", { d: "M43 11h7v8h-7zM40 19h13M46 6v5", fill: "#ffd36b", stroke: ink, "stroke-width": "1.7" })
    );
  } else {
    svg.append(
      svgNode("path", { d: "M23 48c-1-10 1-20 9-29 8 9 10 19 9 29", fill: "#8f7bff", stroke: ink, "stroke-width": "2" }),
      svgNode("path", { d: "M32 44c-12-1-18-8-17-18 11 0 18 6 17 18Zm0-9c10-1 16-7 15-16-10 1-16 7-15 16Z", fill: "#ffd36b", stroke: ink, "stroke-width": "2" }),
      svgNode("path", { d: "M21 49h22l-3 8H24z", fill: "#ffb27a", stroke: ink, "stroke-width": "2" })
    );
  }
  return svg;
}

function monthKey(index) {
  return `2027-${String(index + 1).padStart(2, "0")}`;
}

function formatMonth(key) {
  return MONTHS[Number(key.slice(5)) - 1]?.full || "Month";
}

function isExampleResolution(resolution) {
  return Boolean(resolution && resolution.id.startsWith("sample-"));
}

function hasExamples() {
  return state.resolutions.some(isExampleResolution);
}

function resolutionFor(id) {
  return state.resolutions.find((resolution) => resolution.id === id);
}

function currentCheckins(resolutionId) {
  return state.checkins[resolutionId] || {};
}

function setScreen(next) {
  screen = next;
  document.body.dataset.screen = next;
  yearScreen.hidden = next !== "year";
  yearAside.hidden = next !== "year";
  checkinScreen.hidden = next !== "checkin";
  manageScreen.hidden = next !== "manage";
  reflectionsScreen.hidden = next !== "reflections";
  insightsScreen.hidden = next !== "insights";

  document.querySelectorAll("[data-nav]").forEach((button) => {
    const current = button.dataset.nav === next;
    if (current) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });

  if (next === "checkin") refreshCheckinForm();
  if (next === "manage") renderManageList();
  if (next === "year") renderYear();
  if (next === "reflections") renderReflections();
  if (next === "insights") renderInsights();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function nextMonthToCheck(resolutionId) {
  const records = currentCheckins(resolutionId);
  const nextIndex = MONTHS.findIndex((_, index) => !records[monthKey(index)]);
  return nextIndex < 0 ? "2027-12" : monthKey(nextIndex);
}

/* Isometric floor and resolution piles. A crate represents a checked-in month. */
function floorSpot(x, y, z) {
  return [((x - z) * 0.866).toFixed(1), ((x + z) * 0.5 - y).toFixed(1)].join(" ");
}

function polygon(points, fill) {
  const path = svgNode("path", {
    d: `M${points.map((point) => floorSpot(...point)).join("L")}Z`,
    fill
  });
  return path;
}

function makeCrate(x, y, z, color) {
  const size = 34;
  const left = x - size;
  const right = x + size;
  const back = z - size;
  const front = z + size;
  const top = y + 25;
  const group = svgNode("g");
  group.append(
    polygon([[left, y, front], [right, y, front], [right, top, front], [left, top, front]], `color-mix(in srgb, ${color}, #2b1d4a 8%)`),
    polygon([[right, y, back], [right, y, front], [right, top, front], [right, top, back]], `color-mix(in srgb, ${color}, #2b1d4a 28%)`),
    polygon([[left, top, back], [right, top, back], [right, top, front], [left, top, front]], `color-mix(in srgb, ${color}, #fff 22%)`),
    polygon([[left, y + 4, front], [right, y + 4, front], [right, y + 7, front], [left, y + 7, front]], "#00000018")
  );
  return group;
}

function makePile(resolution, index, across, gap, offset, active) {
  const x = (index % across) * gap - offset;
  const z = Math.floor(index / across) * gap - offset;
  const group = svgNode("g", {
    class: `pile${active ? " on" : ""}`,
    tabindex: "0",
    role: "button",
    "data-pick": resolution.id,
    "aria-label": `${resolution.name}, ${Object.keys(currentCheckins(resolution.id)).length} check-ins`
  });
  const pad = polygon([[x - 46, 0, z - 46], [x + 46, 0, z - 46], [x + 46, 0, z + 46], [x - 46, 0, z + 46]], "#00000017");
  pad.setAttribute("class", "pad");
  group.append(pad);

  const records = Object.values(currentCheckins(resolution.id));
  const crates = Math.min(8, records.length);
  const colors = ["#8f7bff", "#ffb27a", "#ffd36b"];
  for (let n = 0; n < Math.max(1, crates); n += 1) {
    group.append(makeCrate(x, n * 26, z, colors[index % colors.length]));
  }

  const [tx, ty] = floorSpot(x, crates * 26 + 35, z).split(" ").map(Number);
  const tag = svgNode("g", { class: "tag", transform: `translate(${tx} ${ty + 23})` });
  const label = svgNode("text", { x: "0", y: "0" });
  label.textContent = String(records.length);
  tag.append(label);
  group.append(tag);
  return group;
}

function renderScene() {
  const scene = $("#scene");
  scene.replaceChildren();

  const across = Math.max(3, Math.ceil(Math.sqrt(state.resolutions.length + 1)));
  const gap = 124;
  const offset = (across - 1) / 2 * gap;
  const half = offset + 72;

  scene.setAttribute("viewBox", `${-half * 1.78} ${-half - 180} ${half * 3.56} ${half * 2 + 235}`);
  const floorSize = half;
  scene.append(
    polygon([[-floorSize, -15, floorSize], [floorSize, -15, floorSize], [floorSize, 0, floorSize], [-floorSize, 0, floorSize]], "#e08a55"),
    polygon([[floorSize, -15, -floorSize], [floorSize, -15, floorSize], [floorSize, 0, floorSize], [floorSize, 0, -floorSize]], "#b9623f"),
    polygon([[-floorSize, 0, -floorSize], [floorSize, 0, -floorSize], [floorSize, 0, floorSize], [-floorSize, 0, floorSize]], "var(--ap-floor)")
  );

  for (let row = 0; row < across; row += 1) {
    for (let column = 0; column < across; column += 1) {
      const x = column * gap - offset;
      const z = row * gap - offset;
      if ((row + column) % 2 === 0) {
        scene.append(polygon([[x - 60, 0, z - 60], [x + 60, 0, z - 60], [x + 60, 0, z + 60], [x - 60, 0, z + 60]], "#ffffff20"));
      }
    }
  }

  state.resolutions.forEach((resolution, index) => {
    scene.append(makePile(resolution, index, across, gap, offset, resolution.id === selectedResolutionId));
  });
}

function showSelectedResolution() {
  const card = $("#card");
  card.replaceChildren();
  const resolution = resolutionFor(selectedResolutionId);

  if (!resolution) {
    card.append(makeElement("h2", "", "Nothing here yet"));
    card.append(makeElement("p", "", "Add your first resolution below."));
    return;
  }

  const summary = makeElement("div", "selected-summary");
  const emblem = makeElement("span", "emblem");
  emblem.append(makeEmblem(resolution.emblem));
  const copy = makeElement("div", "selected-copy");
  const title = makeElement("h2", "", resolution.name);
  const note = makeElement("p", "", resolution.why || "One small step at a time.");
  copy.append(title);
  if (isExampleResolution(resolution)) copy.append(makeElement("span", "example-badge", "Example"));
  copy.append(note);
  summary.append(emblem, copy);
  card.append(summary);

  const checks = Object.keys(currentCheckins(resolution.id)).length;
  card.append(makeElement("p", "", `${checks} of 12 months checked in. ${checks ? "Every kind of month belongs." : "Your first check-in can start anywhere."}`));

  const months = makeElement("div", "selected-months");
  MONTHS.forEach((month, index) => {
    const key = monthKey(index);
    const record = currentCheckins(resolution.id)[key];
    const button = makeElement("button", record ? `is-${record.status}` : "", month.short);
    button.type = "button";
    button.dataset.resolution = resolution.id;
    button.dataset.month = key;
    button.classList.add("month-button");
    button.setAttribute("aria-label", `${month.full}${record ? `, ${record.status.replace("-", " ")}` : ", no check-in yet"}. Open check-in`);
    months.append(button);
  });
  card.append(months);

  const actions = makeElement("div", "card-actions");
  const checkin = makeElement("button", "", "Check in");
  checkin.type = "button";
  checkin.dataset.startCheckin = resolution.id;
  checkin.dataset.month = nextMonthToCheck(resolution.id);
  const edit = makeElement("button", "", "Edit");
  edit.type = "button";
  edit.dataset.editResolution = resolution.id;
  const remove = makeElement("button", "", "Delete");
  remove.type = "button";
  remove.dataset.deleteResolution = resolution.id;
  actions.append(checkin, edit, remove);
  card.append(actions);
}

function renderResolutionList() {
  const list = $("#list");
  list.replaceChildren();
  const found = state.resolutions.filter((resolution) => resolution.name.toLowerCase().includes(searchWords.toLowerCase()));

  found.forEach((resolution, index) => {
    const item = makeElement("li");
    const button = makeElement("button", resolution.id === selectedResolutionId ? "is-selected" : "");
    button.type = "button";
    button.dataset.pick = resolution.id;
    button.style.setProperty("--item-color", ["#7cb518", "#5fc7e8", "#b5449b", "#ffb01f", "#8f7bff"][index % 5]);
    const dot = makeElement("i");
    const name = makeElement("span", "", resolution.name);
    const total = makeElement("b", "", String(Object.keys(currentCheckins(resolution.id)).length));
    button.append(dot, name, total);
    item.append(button);
    list.append(item);
  });

  if (!found.length) {
    const empty = makeElement("li", "empty", searchWords ? "No resolutions match that search." : "No resolutions yet.");
    list.append(empty);
  }

  $("#yearEmpty").hidden = state.resolutions.length > 0;
  $("#exampleLine").hidden = !hasExamples();
  $("#clearConfirm").hidden = !clearIsOpen;
}

function renderProgress() {
  const allRecords = Object.values(state.checkins).flatMap((records) => Object.values(records || {}));
  const done = allRecords.filter((record) => record.status === "done").length;
  const onTrack = allRecords.filter((record) => record.status === "on-track").length;
  const offTrack = allRecords.filter((record) => record.status === "off-track").length;
  const total = allRecords.length;
  const score = total ? Math.round(((done + onTrack * 0.7 + offTrack * 0.3) / total) * 100) : 0;

  $("#floorSummary").textContent = `${state.resolutions.length} ${state.resolutions.length === 1 ? "resolution" : "resolutions"} on the floor · ${total} monthly check-ins`;
  const mascot = $("#mascot");
  mascot.dataset.mood = score >= 75 && total ? "blooming" : total ? "steady" : "growing";
}

function renderYear() {
  if (!state.resolutions.some((resolution) => resolution.id === selectedResolutionId)) {
    selectedResolutionId = state.resolutions[0]?.id || "";
  }
  renderScene();
  showSelectedResolution();
  renderResolutionList();
  renderProgress();
  renderReflections();
  renderInsights();
}

function renderMonthScrubber() {
  const scrubber = $("#monthScrubber");
  if (!scrubber) return;
  scrubber.replaceChildren();

  MONTHS.forEach((month, index) => {
    const key = monthKey(index);
    const button = makeElement("button", "scrubber-month", month.short);
    button.type = "button";
    button.dataset.pickMonth = key;
    button.setAttribute("aria-pressed", String(selectedCheckin.month === key));
    button.setAttribute("aria-label", `Choose ${month.full}`);
    const checked = state.resolutions.reduce((count, resolution) => count + (currentCheckins(resolution.id)[key] ? 1 : 0), 0);
    if (checked) button.classList.add("has-checkins");
    scrubber.append(button);
  });

  const totalSaved = Object.values(state.checkins).reduce((sum, records) => sum + Object.keys(records || {}).length, 0);
  const remaining = Math.max(0, state.resolutions.length * 12 - totalSaved);
  $("#scrubberCounts").textContent = `${totalSaved} check-ins saved · ${remaining} resolution-months remaining`;
}

function refreshCheckinForm() {
  const select = $("#checkResolution");
  const previous = selectedCheckin.resolutionId;
  select.replaceChildren();

  state.resolutions.forEach((resolution) => {
    const option = document.createElement("option");
    option.value = resolution.id;
    option.textContent = resolution.name;
    select.append(option);
  });

  if (!state.resolutions.length) {
    const option = document.createElement("option");
    option.value = "";
    option.textContent = "Add a resolution first";
    select.append(option);
    select.disabled = true;
  } else {
    select.disabled = false;
    selectedCheckin.resolutionId = state.resolutions.some((item) => item.id === previous) ? previous : state.resolutions[0].id;
    select.value = selectedCheckin.resolutionId;
  }

  const monthSelect = $("#checkMonth");
  monthSelect.replaceChildren();
  MONTHS.forEach((month, index) => {
    const option = document.createElement("option");
    option.value = monthKey(index);
    option.textContent = month.full;
    monthSelect.append(option);
  });
  monthSelect.value = selectedCheckin.month;
  renderMonthScrubber();

  if (state.resolutions.length) {
    loadCheckinRecord();
  } else {
    $("#checkinForm").querySelectorAll('input[name="status"]').forEach((input) => { input.checked = false; });
    $("#reflection").value = "";
    $("#removeCheckin").hidden = true;
    $("#checkinMessage").textContent = "Add a resolution before making a monthly check-in.";
  }
}

function loadCheckinRecord() {
  const record = currentCheckins(selectedCheckin.resolutionId)[selectedCheckin.month];
  $("#checkinForm").querySelectorAll('input[name="status"]').forEach((input) => {
    input.checked = Boolean(record && input.value === record.status);
  });
  $("#reflection").value = record?.reflection || "";
  $("#removeCheckin").hidden = !record;
  $("#checkinMessage").textContent = record ? "Saved in this browser. Your note updates automatically." : "Changes save in this browser as you go.";
  renderMonthScrubber();
}

function saveCurrentCheckin(goNext = false) {
  const resolutionId = $("#checkResolution").value;
  const month = $("#checkMonth").value;
  const status = $("#checkinForm").querySelector('input[name="status"]:checked')?.value;

  if (!resolutionId || !status) {
    $("#checkinMessage").textContent = "Choose a status to save this check-in.";
    return false;
  }

  if (!state.checkins[resolutionId]) state.checkins[resolutionId] = {};
  state.checkins[resolutionId][month] = { status, reflection: $("#reflection").value.trim() };
  setUserOwned();
  renderYear();
  $("#removeCheckin").hidden = false;

  if (goNext) {
    selectedCheckin.month = monthKey(Number(month.slice(5)) % 12);
    $("#checkMonth").value = selectedCheckin.month;
    loadCheckinRecord();
    $("#checkinMessage").textContent = `Saved. Next up: ${formatMonth(selectedCheckin.month)}.`;
  } else {
    $("#checkinMessage").textContent = `${formatMonth(month)} saved in this browser.`;
  }
  return true;
}

function renderDailyHistory() {
  const host = $("#dailyHistory");
  if (!host) return;
  host.replaceChildren();
  const entries = Object.entries(state.dailyLogs || {}).sort(([a], [b]) => b.localeCompare(a)).slice(0, 7);
  if (!entries.length) {
    host.append(makeElement("p", "daily-empty", "Your daily notes will collect here. There is no streak to maintain—just a place to notice your days."));
    return;
  }
  entries.forEach(([date, entry]) => {
    const card = makeElement("article", "daily-entry");
    const head = makeElement("div", "daily-entry-head");
    head.append(makeElement("strong", "", new Date(`${date}T12:00:00`).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })), makeElement("span", "daily-mood", entry.mood || "steady"));
    card.append(head);
    if (entry.win) card.append(makeElement("p", "", entry.win));
    if (entry.tomorrow) card.append(makeElement("small", "", `Tomorrow: ${entry.tomorrow}`));
    const edit = makeElement("button", "text-button", "Edit note");
    edit.type = "button";
    edit.dataset.editDaily = date;
    card.append(edit);
    host.append(card);
  });
}

function loadDailyEntry(date) {
  const entry = state.dailyLogs[date] || {};
  $("#dailyMood").value = entry.mood || "bright";
  $("#dailyWin").value = entry.win || "";
  $("#dailyTomorrow").value = entry.tomorrow || "";
  $("#dailyMessage").textContent = entry.win || entry.tomorrow ? "This note is saved on this device." : "A small note is enough. You can leave any field blank.";
}

function renderManageList() {
  const list = $("#manageList");
  list.replaceChildren();

  state.resolutions.forEach((resolution) => {
    const row = makeElement("div", "manage-row");
    const emblem = makeElement("span", "emblem");
    emblem.append(makeEmblem(resolution.emblem));
    const copy = makeElement("div", "manage-copy");
    copy.append(makeElement("strong", "", resolution.name));
    copy.append(makeElement("small", "", resolution.why || "No personal note yet."));
    const actions = makeElement("div", "manage-actions");
    const edit = makeElement("button", "text-button", "Edit");
    edit.type = "button";
    edit.dataset.editResolution = resolution.id;
    const remove = makeElement("button", "text-button", "Delete");
    remove.type = "button";
    remove.dataset.deleteResolution = resolution.id;
    actions.append(edit, remove);
    row.append(emblem, copy, actions);
    list.append(row);
  });

  $("#manageEmpty").hidden = state.resolutions.length > 0;
  $("#goalCount").textContent = `${state.resolutions.length} ${state.resolutions.length === 1 ? "resolution" : "resolutions"}`;
}

function resetResolutionForm() {
  editingId = null;
  $("#resolutionForm").reset();
  $("#manageHeading").textContent = "Add a resolution";
  $("#saveResolution").textContent = "Add resolution";
  $("#cancelEdit").hidden = true;
  $("#resolutionMessage").textContent = "";
}

function beginEditResolution(id) {
  const resolution = resolutionFor(id);
  if (!resolution) return;

  editingId = id;
  $("#resolutionName").value = resolution.name;
  $("#resolutionWhy").value = resolution.why || "";
  $("#resolutionEmblem").value = resolution.emblem || "sprout";
  $("#manageHeading").textContent = "Edit resolution";
  $("#saveResolution").textContent = "Save changes";
  $("#cancelEdit").hidden = false;
  $("#resolutionMessage").textContent = "";
  setScreen("manage");
  $("#resolutionName").focus();
}

function deleteResolution(id) {
  const index = state.resolutions.findIndex((resolution) => resolution.id === id);
  if (index < 0) return;

  const resolution = state.resolutions[index];
  deletedResolution = {
    resolution,
    index,
    checkins: state.checkins[id] ? { ...state.checkins[id] } : null
  };
  state.resolutions.splice(index, 1);
  delete state.checkins[id];
  if (selectedResolutionId === id) selectedResolutionId = state.resolutions[0]?.id || "";
  setUserOwned();
  $("#undoMessage").textContent = `${resolution.name} removed.`;
  $("#undoToast").hidden = false;
  renderYear();
  renderManageList();
  refreshCheckinForm();
}

function undoDelete() {
  if (!deletedResolution) return;
  const { resolution, index, checkins } = deletedResolution;
  state.resolutions.splice(Math.min(index, state.resolutions.length), 0, resolution);
  if (checkins) state.checkins[resolution.id] = checkins;
  selectedResolutionId = resolution.id;
  deletedResolution = null;
  $("#undoToast").hidden = true;
  setUserOwned();
  renderYear();
  renderManageList();
  refreshCheckinForm();
}

function openCheckin(resolutionId, month) {
  selectedCheckin.resolutionId = resolutionId;
  selectedCheckin.month = month;
  setScreen("checkin");
  $("#checkResolution").value = resolutionId;
  $("#checkMonth").value = month;
  loadCheckinRecord();
}

function renderReflections() {
  const list = $("#reflectionList");
  if (!list) return;

  const resolutionFilter = $("#reflectionResolution");
  const monthFilter = $("#reflectionMonth");
  const statusFilter = $("#reflectionStatus");
  const sampleToggle = $("#showSampleNotes");
  const previousResolution = resolutionFilter.value || "all";
  const previousMonth = monthFilter.value || "all";

  resolutionFilter.replaceChildren();
  const allResolutions = makeElement("option", "", "All resolutions");
  allResolutions.value = "all";
  resolutionFilter.append(allResolutions);
  state.resolutions.forEach((resolution) => {
    const option = makeElement("option", "", resolution.name);
    option.value = resolution.id;
    resolutionFilter.append(option);
  });
  resolutionFilter.value = state.resolutions.some((item) => item.id === previousResolution) ? previousResolution : "all";

  monthFilter.replaceChildren();
  const allMonths = makeElement("option", "", "All months");
  allMonths.value = "all";
  monthFilter.append(allMonths);
  MONTHS.forEach((month, index) => {
    const option = makeElement("option", "", month.full);
    option.value = monthKey(index);
    monthFilter.append(option);
  });
  monthFilter.value = MONTHS.some((_, index) => monthKey(index) === previousMonth) ? previousMonth : "all";

  list.replaceChildren();
  const entries = [];
  state.resolutions.forEach((resolution) => {
    if (resolutionFilter.value !== "all" && resolution.id !== resolutionFilter.value) return;
    if (!sampleToggle.checked && isExampleResolution(resolution)) return;

    Object.entries(currentCheckins(resolution.id)).forEach(([month, record]) => {
      if (!record.reflection) return;
      if (monthFilter.value !== "all" && month !== monthFilter.value) return;
      if (statusFilter.value !== "all" && record.status !== statusFilter.value) return;
      entries.push({ resolution, month, record });
    });
  });
  entries.sort((a, b) => a.month.localeCompare(b.month) || a.resolution.name.localeCompare(b.resolution.name));

  let activeMonth = "";
  entries.forEach(({ resolution, month, record }) => {
    if (month !== activeMonth) {
      activeMonth = month;
      list.append(makeElement("h2", "reflection-month-heading", formatMonth(month)));
    }

    const row = makeElement("article", "reflection-row");
    const top = makeElement("div", "reflection-row-top");
    const emblem = makeElement("span", "emblem reflection-emblem");
    emblem.append(makeEmblem(resolution.emblem));
    const copy = makeElement("div", "reflection-copy");
    const meta = makeElement("span", "reflection-meta", resolution.name);
    if (isExampleResolution(resolution)) meta.append(makeElement("span", "example-badge", "Example"));
    copy.append(meta);
    if (resolution.why) copy.append(makeElement("p", "reflection-why", resolution.why));
    const seal = makeElement("span", `status-seal status-${record.status}`, record.status.replace("-", " "));
    top.append(emblem, copy, seal);
    row.append(top, makeElement("p", "reflection-text", record.reflection));

    const actions = makeElement("div", "reflection-actions");
    const edit = makeElement("button", "text-button", "Edit note");
    edit.type = "button";
    edit.dataset.editReflection = resolution.id;
    edit.dataset.month = month;
    const jump = makeElement("button", "text-button", "Open check-in");
    jump.type = "button";
    jump.dataset.jumpReflection = resolution.id;
    jump.dataset.month = month;
    actions.append(edit, jump);
    row.append(actions);
    list.append(row);
  });

  $("#reflectionEmpty").hidden = entries.length > 0;
  $("#reflectionEmptyText").textContent = entries.length ? "" : "No notes match these filters. Try another month or log a check-in.";
}

function renderInsights() {
  const allRecords = Object.values(state.checkins).flatMap((records) => Object.values(records || {}));
  const done = allRecords.filter((record) => record.status === "done").length;
  const onTrack = allRecords.filter((record) => record.status === "on-track").length;
  const offTrack = allRecords.filter((record) => record.status === "off-track").length;
  const total = allRecords.length;
  const score = total ? Math.round(((done + onTrack * 0.7 + offTrack * 0.3) / total) * 100) : 0;

  $("#insightMomentum").textContent = `${score}%`;
  $("#insightRing").style.setProperty("--ring-value", `${score}%`);
  $("#insightDone").textContent = String(done);
  $("#insightOnTrack").textContent = String(onTrack);
  $("#insightOffTrack").textContent = String(offTrack);
  $("#insightCaption").textContent = hasExamples()
    ? "Includes sample progress from the example resolutions."
    : total
      ? `${total} saved ${total === 1 ? "check-in" : "check-ins"} make up this snapshot.`
      : "Your momentum begins whenever you are ready.";

  const scored = state.resolutions.map((resolution) => {
    const records = Object.values(currentCheckins(resolution.id));
    const good = records.filter((record) => record.status === "done" || record.status === "on-track").length;
    const off = records.filter((record) => record.status === "off-track").length;
    return { resolution, records, good, off, consistency: records.length ? Math.round(good / records.length * 100) : 0 };
  });
  const active = scored.filter((item) => item.records.length);
  const best = [...active].sort((a, b) => b.consistency - a.consistency || b.records.length - a.records.length)[0];
  const needs = [...active].sort((a, b) => b.off - a.off || a.records.length - b.records.length)[0];

  $("#consistencySummary").textContent = best
    ? `${best.resolution.name} has the steadiest rhythm so far.`
    : "Your first check-in will start a gentle rhythm.";
  const details = $("#consistencyDetails");
  details.replaceChildren();
  if (best) details.append(makeElement("p", "consistency-highlight", `${best.consistency}% steady across ${best.records.length} ${best.records.length === 1 ? "month" : "months"}`));

  const attention = $("#needsAttention");
  attention.replaceChildren();
  attention.append(makeElement("p", "subtle", needs
    ? `${needs.resolution.name}: a fresh check-in can help you find your next small step.`
    : "No check-ins to revisit. Your year can begin whenever it feels right."));

  const consistent = $("#mostConsistent");
  consistent.replaceChildren();
  consistent.append(makeElement("p", "subtle", best
    ? `${best.resolution.name}: ${best.consistency}% of recorded months are Done or On Track.`
    : "Add a check-in and your steady steps will appear here."));

  const heatmap = $("#heatmap");
  heatmap.replaceChildren();
  heatmap.append(makeElement("span", "heatmap-corner", "Resolution"));
  MONTHS.forEach((month) => heatmap.append(makeElement("span", "heatmap-month", month.short)));
  state.resolutions.forEach((resolution) => {
    const label = makeElement("span", "heatmap-resolution", resolution.name);
    if (isExampleResolution(resolution)) label.append(makeElement("span", "example-badge", "Example"));
    heatmap.append(label);
    MONTHS.forEach((month, index) => {
      const key = monthKey(index);
      const record = currentCheckins(resolution.id)[key];
      const cell = makeElement("button", `heatmap-cell${record ? ` is-${record.status}` : ""}`, record ? record.status.replace("-", " ") : "Add");
      cell.type = "button";
      cell.dataset.resolution = resolution.id;
      cell.dataset.month = key;
      cell.setAttribute("aria-label", `${resolution.name}, ${month.full}: ${record ? record.status.replace("-", " ") : "no check-in"}. Edit check-in`);
      heatmap.append(cell);
    });
  });
}

document.addEventListener("click", (event) => {
  const nav = event.target.closest("[data-nav]");
  if (nav) {
    setScreen(nav.dataset.nav);
    return;
  }

  const addButton = event.target.closest("[data-go-manage], #add");
  if (addButton) {
    resetResolutionForm();
    setScreen("manage");
    $("#resolutionName").focus();
    return;
  }

  const startCheckin = event.target.closest("[data-start-checkin]");
  if (startCheckin) {
    openCheckin(startCheckin.dataset.startCheckin, startCheckin.dataset.month);
    return;
  }

  const pile = event.target.closest("[data-pick]");
  if (pile) {
    selectedResolutionId = pile.dataset.pick;
    renderYear();
    return;
  }

  const monthButton = event.target.closest(".month-button");
  if (monthButton) {
    openCheckin(monthButton.dataset.resolution, monthButton.dataset.month);
    return;
  }

  const heatmapCell = event.target.closest(".heatmap-cell");
  if (heatmapCell) {
    openCheckin(heatmapCell.dataset.resolution, heatmapCell.dataset.month);
    return;
  }

  const editButton = event.target.closest("[data-edit-resolution]");
  if (editButton) {
    beginEditResolution(editButton.dataset.editResolution);
    return;
  }

  const deleteButton = event.target.closest("[data-delete-resolution]");
  if (deleteButton) {
    deleteResolution(deleteButton.dataset.deleteResolution);
    return;
  }

  if (event.target.closest("#clearAllButton")) {
    clearIsOpen = true;
    $("#clearConfirm").hidden = false;
    $("#clearQuestion").textContent = "Remove example resolutions and their check-ins? Your own resolutions will stay.";
    $("#confirmClear").focus();
    return;
  }

  if (event.target.closest("#cancelClear")) {
    clearIsOpen = false;
    renderResolutionList();
    return;
  }

  if (event.target.closest("#confirmClear")) {
    const exampleIds = new Set(state.resolutions.filter(isExampleResolution).map((resolution) => resolution.id));
    state.resolutions = state.resolutions.filter((resolution) => !exampleIds.has(resolution.id));
    exampleIds.forEach((id) => delete state.checkins[id]);
    state.examples = false;
    clearIsOpen = false;
    deletedResolution = null;
    $("#undoToast").hidden = true;
    saveState();
    renderYear();
    renderManageList();
    refreshCheckinForm();
    return;
  }

  const pickedMonth = event.target.closest("[data-pick-month]");
  if (pickedMonth) {
    selectedCheckin.month = pickedMonth.dataset.pickMonth;
    $("#checkMonth").value = selectedCheckin.month;
    loadCheckinRecord();
    return;
  }

  const reflectionAction = event.target.closest("[data-edit-reflection], [data-jump-reflection]");
  if (reflectionAction) {
    openCheckin(reflectionAction.dataset.editReflection || reflectionAction.dataset.jumpReflection, reflectionAction.dataset.month);
    return;
  }

  if (event.target.closest("#undoDelete")) undoDelete();
});

$("#scene").addEventListener("keydown", (event) => {
  const pile = event.target.closest("[data-pick]");
  if (pile && ["Enter", " "].includes(event.key)) {
    event.preventDefault();
    selectedResolutionId = pile.dataset.pick;
    renderYear();
    const matching = document.querySelector(`#scene [data-pick="${CSS.escape(selectedResolutionId)}"]`);
    matching?.focus({ preventScroll: true });
  }
});

$("#find").addEventListener("input", (event) => {
  searchWords = event.target.value;
  renderResolutionList();
});

$("#checkResolution").addEventListener("change", (event) => {
  selectedCheckin.resolutionId = event.target.value;
  loadCheckinRecord();
});

$("#checkMonth").addEventListener("change", (event) => {
  selectedCheckin.month = event.target.value;
  loadCheckinRecord();
});

$("#checkinForm").querySelectorAll('input[name="status"]').forEach((input) => {
  input.addEventListener("change", () => saveCurrentCheckin(false));
});

$("#reflection").addEventListener("input", () => {
  const status = $("#checkinForm").querySelector('input[name="status"]:checked')?.value;
  if (status) saveCurrentCheckin(false);
  else $("#checkinMessage").textContent = "Choose a status first, then your note will save automatically.";
});

$("#checkinForm").addEventListener("submit", (event) => {
  event.preventDefault();
  saveCurrentCheckin(true);
});

["reflectionResolution", "reflectionMonth", "reflectionStatus", "showSampleNotes"].forEach((id) => {
  $(`#${id}`).addEventListener("change", renderReflections);
});

$("#dailyDate").addEventListener("change", (event) => loadDailyEntry(event.target.value));

$("#dailyForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const date = $("#dailyDate").value;
  if (!date) return;
  state.dailyLogs[date] = {
    mood: $("#dailyMood").value,
    win: $("#dailyWin").value.trim(),
    tomorrow: $("#dailyTomorrow").value.trim()
  };
  setUserOwned();
  $("#dailyMessage").textContent = "Saved. Thank you for showing up for yourself today.";
  renderDailyHistory();
});

$("#dailyHistory").addEventListener("click", (event) => {
  const button = event.target.closest("[data-edit-daily]");
  if (!button) return;
  $("#dailyDate").value = button.dataset.editDaily;
  loadDailyEntry(button.dataset.editDaily);
  $("#dailyForm").scrollIntoView({ behavior: "smooth", block: "center" });
});

$("#exportData").addEventListener("click", () => {
  const payload = { ...state, exportedAt: new Date().toISOString(), formatVersion: 1 };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `year-in-motion-backup-${new Date().toISOString().slice(0, 10)}.json`;
  anchor.click();
  URL.revokeObjectURL(url);
  $("#dataMessage").textContent = "Your backup has been prepared.";
});

$("#importData").addEventListener("change", async (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  try {
    const imported = JSON.parse(await file.text());
    if (!imported || !Array.isArray(imported.resolutions) || !imported.checkins || typeof imported.checkins !== "object") {
      throw new Error("This file does not look like a Year in Motion backup.");
    }
    const validResolutions = imported.resolutions.every((item) => item && typeof item.id === "string" && typeof item.name === "string");
    if (!validResolutions) throw new Error("The backup contains an invalid resolution.");
    state = { examples: Boolean(imported.examples), resolutions: imported.resolutions, checkins: imported.checkins, dailyLogs: imported.dailyLogs && typeof imported.dailyLogs === "object" ? imported.dailyLogs : {} };
    selectedResolutionId = state.resolutions[0]?.id || "";
    selectedCheckin = { resolutionId: selectedResolutionId, month: "2027-01" };
    saveState();
    renderYear(); renderManageList(); refreshCheckinForm(); renderDailyHistory();
    loadDailyEntry($("#dailyDate").value || todayISO);
    $("#dataMessage").textContent = "Backup restored successfully.";
  } catch (error) {
    $("#dataMessage").textContent = error.message || "Could not read this backup.";
  } finally {
    event.target.value = "";
  }
});

$("#removeCheckin").addEventListener("click", () => {
  const records = state.checkins[selectedCheckin.resolutionId];
  if (!records || !records[selectedCheckin.month]) return;
  delete records[selectedCheckin.month];
  if (Object.keys(records).length === 0) delete state.checkins[selectedCheckin.resolutionId];
  setUserOwned();
  renderYear();
  loadCheckinRecord();
  $("#checkinMessage").textContent = `${formatMonth(selectedCheckin.month)} check-in removed.`;
});

$("#resolutionForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = $("#resolutionName").value.trim();
  if (!name) {
    $("#resolutionMessage").textContent = "Add a short name for this resolution.";
    $("#resolutionName").focus();
    return;
  }

  const details = {
    name,
    why: $("#resolutionWhy").value.trim(),
    emblem: $("#resolutionEmblem").value
  };

  if (editingId) {
    const resolution = resolutionFor(editingId);
    if (!resolution) return;
    Object.assign(resolution, details);
    selectedResolutionId = resolution.id;
  } else {
    const id = `goal-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    state.resolutions.push({ id, ...details });
    selectedResolutionId = id;
  }

  setUserOwned();
  const wasEditing = Boolean(editingId);
  resetResolutionForm();
  $("#resolutionMessage").textContent = wasEditing ? `${name} updated.` : `${name} added to your year.`;
  renderManageList();
  renderYear();
  refreshCheckinForm();
});

$("#cancelEdit").addEventListener("click", resetResolutionForm);

renderYear();
renderManageList();
refreshCheckinForm();
const todayISO = new Date().toISOString().slice(0, 10);
$("#dailyDate").value = todayISO;
loadDailyEntry(todayISO);
renderDailyHistory();