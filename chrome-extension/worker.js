importScripts('modules.js');

async function startFeatures(sender) {
  const preferences = await chrome.storage.local.get(modules.map(feature => feature.id));
  const enabled = modules.filter(feature => preferences[feature.id] !== false);
  const target = { tabId: sender.tab.id, documentIds: [sender.documentId] };
  for (const world of ['ISOLATED', 'MAIN']) {
    const files = enabled.filter(feature => Boolean(feature.pageWorld) === (world === 'MAIN'))
      .map(feature => `features/${feature.id}.js`);
    if (files.length) await chrome.scripting.executeScript({ target, world, files });
  }
  return { ok: true, items: preferences.items !== false };
}

async function outpostAttacks() {
  const response = await fetch('https://deadfrontier.com/OACheck.php', {
    credentials: 'omit', redirect: 'error', cache: 'no-store', signal: AbortSignal.timeout(12000)
  });
  if (!response.ok) throw new Error(`Outpost feed returned ${response.status}`);
  const ids = await response.json();
  if (!Array.isArray(ids)) throw new Error('Unexpected outpost feed');
  return { ok: true, ids: ids.filter(id => typeof id === 'string') };
}

chrome.runtime.onMessage.addListener((message, sender, reply) => {
  if (!sender.tab || sender.origin !== 'https://fairview.deadfrontier.com') return;
  if (message?.type !== 'start' && message?.type !== 'outposts') return;
  (async () => {
    try {
      reply(await (message.type === 'start' ? startFeatures(sender) : outpostAttacks()));
    } catch (error) {
      reply({ ok: false, error: error.message });
    }
  })();
  return true;
});
