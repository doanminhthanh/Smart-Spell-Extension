chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.sync.get(["enabled", "disabledDomains"], (data) => {
    chrome.storage.sync.set({
      enabled: data.enabled !== undefined ? data.enabled : true,
      disabledDomains: data.disabledDomains || []
    });
  });
});
