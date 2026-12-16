// --- On/off (off is traditional view) ---------------------------------------

const enabled = document.getElementById('enabled');
chrome.storage.local.get({ traditional: false }, (data) => (enabled.checked = !data.traditional));
// Either way, reloads the tab if it's the Docs home page so the change applies
// cleanly (Google's templates row, for one, was laid out while hidden).
enabled.addEventListener('change', async () => {
  await chrome.storage.local.set({ traditional: !enabled.checked });
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (/^https:\/\/docs\.google\.com\/document\/(?!(u\/\d+\/)?d\/)/.test(tab?.url || '')) chrome.tabs.reload(tab.id);
});

// --- Preview height ---------------------------------------------------------

const slider = document.getElementById('slider');
const value = document.getElementById('value');

function show(height) {
  slider.value = height || 200;
  value.textContent = height ? `${height}px` : 'Default';
}

chrome.storage.local.get({ previewHeight: null }, ({ previewHeight }) => show(previewHeight));

slider.addEventListener('input', () => {
  const previewHeight = Number(slider.value);
  show(previewHeight);
  chrome.storage.local.set({ previewHeight });
});

document.getElementById('reset').addEventListener('click', () => {
  show(null);
  chrome.storage.local.set({ previewHeight: null });
});
