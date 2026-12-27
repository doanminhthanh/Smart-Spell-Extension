const toggleEnabled = document.getElementById("toggleEnabled");
const toggleDomainBtn = document.getElementById("toggleDomainBtn");
const domainStatus = document.getElementById("domainStatus");
let currentHost = "";
chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  try { currentHost = new URL(tabs[0]?.url || "").hostname; } catch { currentHost = ""; }
  loadState();
});
function loadState() {
  chrome.storage.sync.get(["enabled", "disabledDomains"], (data) => {
    toggleEnabled.checked = data.enabled !== undefined ? data.enabled : true;
    const disabledDomains = data.disabledDomains || [];
    if (!currentHost) { toggleDomainBtn.disabled = true; domainStatus.textContent = "Không áp dụng cho trang hệ thống."; return; }
    const isDisabled = disabledDomains.includes(currentHost);
    toggleDomainBtn.textContent = isDisabled ? `Bật lại trên ${currentHost}` : `Tắt trên ${currentHost}`;
    domainStatus.textContent = isDisabled ? "Đang tắt riêng cho trang này." : "Đang hoạt động bình thường.";
  });
}
toggleEnabled.addEventListener("change", () => chrome.storage.sync.set({ enabled: toggleEnabled.checked }));
toggleDomainBtn.addEventListener("click", () => {
  if (!currentHost) return;
  chrome.storage.sync.get(["disabledDomains"], (data) => {
    let list = data.disabledDomains || [];
    list = list.includes(currentHost) ? list.filter((d) => d !== currentHost) : [...list, currentHost];
    chrome.storage.sync.set({ disabledDomains: list }, loadState);
  });
});
