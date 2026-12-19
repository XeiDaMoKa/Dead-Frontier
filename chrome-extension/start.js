chrome.runtime.sendMessage({ type: 'start' }).then(reply => {
  if (!reply?.ok) console.warn('XeiDF could not start', reply?.error);
}).catch(error => console.warn('XeiDF could not start', error.message));
