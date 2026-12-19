async function render() {
  const preferences = await chrome.storage.local.get(modules.map(feature => feature.id));
  const list = document.querySelector('#features');
  function updateCount() {
    document.querySelector('#count').textContent = `${list.querySelectorAll(':checked').length} / ${modules.length}`;
  }
  for (const feature of modules) {
    const label = document.createElement('label');
    const image = document.createElement('img');
    image.src = `art/${feature.logo}-Logo.png`;
    image.alt = '';
    const caption = document.createElement('span');
    const name = document.createElement('strong');
    name.textContent = feature.name;
    const detail = document.createElement('small');
    detail.textContent = feature.detail;
    caption.append(name, detail);
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.checked = preferences[feature.id] !== false;
    box.addEventListener('change', async () => {
      box.disabled = true;
      try {
        await chrome.storage.local.set({ [feature.id]: box.checked });
        document.querySelector('#status').textContent = 'Saved. Reload the game to apply.';
      } catch {
        box.checked = !box.checked;
        document.querySelector('#status').textContent = 'Could not save. Try again.';
      } finally {
        box.disabled = false;
        updateCount();
      }
    });
    label.append(image, caption, box);
    list.append(label);
  }
  updateCount();
}
render().catch(() => { document.querySelector('#status').textContent = 'Could not read settings. Reopen this panel.'; });
