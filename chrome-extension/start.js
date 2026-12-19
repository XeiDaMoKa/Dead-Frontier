async function start() {
  try {
    const reply = await chrome.runtime.sendMessage({ type: 'start' });
    if (!reply?.items) document.documentElement.dataset.xeidfItemsOff = '';
    if (!reply?.ok) console.warn('XeiDF could not start', reply?.error);
  } catch (error) {
    document.documentElement.dataset.xeidfItemsOff = '';
    console.warn('XeiDF could not start', error.message);
  }
}
start();
