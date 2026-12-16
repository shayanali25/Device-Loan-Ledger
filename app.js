let currentLedger = loadLedger(serializeLedger(equipmentLedger));

const inventoryList = document.getElementById("inventory-list");
const assetSelect = document.getElementById("asset-select");
const checkoutForm = document.getElementById("checkout-form");
const statusBanner = document.getElementById("status-banner");
const auditDateInput = document.getElementById("audit-date");
const auditBtn = document.getElementById("audit-btn");
const overdueList = document.getElementById("overdue-list");
const themeToggle = document.getElementById("theme-toggle");
const addDeviceForm = document.getElementById("add-device-form");
const newAssetTagInput = document.getElementById("new-asset-tag");
const newDeviceTypeInput = document.getElementById("new-device-type");

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark", isDark);
  themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
}

const savedTheme = localStorage.getItem("ledger-theme") || "light";
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
  localStorage.setItem("ledger-theme", nextTheme);
  applyTheme(nextTheme);
});

function formatInputDateToMDY(isoDate) {
  if (!isoDate) return "";
  const [year, month, day] = isoDate.split("-");
  return `${month}/${day}/${year}`;
}

function showBanner(msg) {
  statusBanner.textContent = msg;
  statusBanner.classList.remove("hidden");
}

function renderLedger() {
  inventoryList.innerHTML = "";
  assetSelect.innerHTML = "";

  for (const assetTag in currentLedger) {
    if (!Object.hasOwn(currentLedger, assetTag)) continue;
    const device = currentLedger[assetTag];
    const isOut = device.status === "CheckedOut";

    const card = document.createElement("div");
    card.className = "device-item";

    const details = document.createElement("div");
    details.innerHTML = `
      <strong>#${assetTag} ${device.type}</strong>
      <span class="badge ${isOut ? "badge-out" : "badge-in"}">
        ${isOut ? "Checked Out" : "Available"}
      </span>
      <div class="device-meta">
        ${isOut ? `Borrower: ${device.borrower.name} · Due: ${device.dueDate}` : "Ready for loan"}
      </div>
    `;
    card.appendChild(details);

    if (isOut) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-checkin";
      btn.textContent = "Check In";
      btn.addEventListener("click", () => {
        const result = checkinDevice(currentLedger, assetTag);
        currentLedger = result.ledger;
        showBanner(result.message);
        renderLedger();
        runOverdueAudit();
      });
      card.appendChild(btn);
    }

    inventoryList.appendChild(card);

    const option = document.createElement("option");
    option.value = assetTag;
    option.textContent = `#${assetTag} - ${device.type} (${isOut ? "Checked Out" : "Available"})`;
    assetSelect.appendChild(option);
  }
}

function runOverdueAudit() {
  const mdyDate = formatInputDateToMDY(auditDateInput.value);
  if (!mdyDate) return;

  const overdue = listOverdueDevices(currentLedger, mdyDate);
  overdueList.innerHTML = "";

  if (overdue.length === 0) {
    overdueList.innerHTML = `<p class="device-meta">No overdue devices as of ${mdyDate}.</p>`;
    return;
  }

  overdue.forEach((item) => {
    const row = document.createElement("div");
    row.className = "overdue-item";
    row.innerHTML = `<strong>#${item.assetTag} ${item.type}</strong> — Due ${item.dueDate} (${item.borrower.name})`;
    overdueList.appendChild(row);
  });
}

checkoutForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const assetTag = assetSelect.value;
  const borrower = {
    name: document.getElementById("borrower-name").value.trim(),
    email: document.getElementById("borrower-email").value.trim(),
  };
  const dueDate = formatInputDateToMDY(
    document.getElementById("due-date").value,
  );

  const result = checkoutDevice(currentLedger, assetTag, borrower, dueDate);
  currentLedger = result.ledger;
  showBanner(result.message);
  checkoutForm.reset();
  renderLedger();
  runOverdueAudit();
});

if (addDeviceForm) {
  addDeviceForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const result = addDevice(
      currentLedger,
      newAssetTagInput.value,
      newDeviceTypeInput.value,
    );

    currentLedger = result.ledger;
    showBanner(result.message);

    if (Object.hasOwn(currentLedger, newAssetTagInput.value.trim())) {
      addDeviceForm.reset();
    }

    renderLedger();
  });
}

auditBtn.addEventListener("click", runOverdueAudit);

const todayISO = new Date().toISOString().split("T")[0];
auditDateInput.value = todayISO;

renderLedger();
runOverdueAudit();
