/* LYS V213 — lecteur audio du dossier Revolution francaise, volume initial 15 %. */
(() => {
  'use strict';
  if (window.__LYS_V213_AUDIO__) return;
  window.__LYS_V213_AUDIO__ = true;

  const eventData = typeof D !== 'undefined' ? D['Révolution française'] : null;
  if (!eventData || typeof eventData.deepDescriptionHtml !== 'string') {
    console.error('LYS V213: dossier Revolution francaise introuvable.');
    return;
  }

  const marker = '<div class="rev-scene-topline">';
  const widgetHtml = `
    <div class="rev-audio-widget" data-rev-audio-widget>
      <button class="rev-audio-toggle" type="button" aria-pressed="false" aria-label="Lancer la musique d’ambiance, volume 15 %">
        <span class="rev-audio-glyph" aria-hidden="true">♫</span>
        <span class="rev-audio-copy"><strong>Ambiance musicale</strong><small>Assassin’s Creed Unity · 15 %</small></span>
        <span class="rev-audio-state" data-rev-audio-state>Écouter</span>
      </button>
      <audio data-rev-background-audio src="assets/audio/revolution-francaise-ambiance.mp3" preload="auto" loop playsinline></audio>
    </div>`;

  if (!eventData.deepDescriptionHtml.includes('data-rev-audio-widget')) {
    if (!eventData.deepDescriptionHtml.includes(marker)) {
      console.error('LYS V213: emplacement du lecteur audio introuvable.');
      return;
    }
    eventData.deepDescriptionHtml = eventData.deepDescriptionHtml.replace(marker, widgetHtml + marker);
  }

  const style = document.createElement('style');
  style.id = 'lys-v213-event-audio-style';
  style.textContent = `
    /* Le lecteur est sorti de la scène sticky et placé directement sous body.
       Il reste donc au-dessus des calques de texte et des images du scrollytelling. */
    body > .rev-audio-widget[data-rev-audio-widget]{
      position:fixed!important;z-index:2147483647!important;top:76px!important;
      right:clamp(48px,6vw,92px)!important;width:min(310px,calc(100vw - 72px))!important;
      max-width:310px!important;pointer-events:auto!important;isolation:isolate!important;
      font-family:"DM Sans",sans-serif!important;opacity:1!important;visibility:visible!important;
    }
    body > .rev-audio-widget .rev-audio-toggle{
      position:relative!important;z-index:2147483647!important;pointer-events:auto!important;
      touch-action:manipulation!important;display:flex!important;align-items:center!important;
      gap:11px!important;width:100%!important;min-height:54px!important;padding:9px 13px!important;
      border:1px solid rgba(224,196,151,.48)!important;border-radius:13px!important;
      color:#f5ead8!important;background:rgba(7,14,23,.94)!important;
      -webkit-backdrop-filter:blur(14px)!important;backdrop-filter:blur(14px)!important;
      box-shadow:0 10px 28px rgba(0,0,0,.42)!important;cursor:pointer!important;
      text-align:left!important;user-select:none!important;
      transition:background .2s ease,border-color .2s ease,transform .2s ease!important;
    }
    body > .rev-audio-widget .rev-audio-toggle:hover{
      background:rgba(19,31,45,.98)!important;border-color:rgba(231,199,148,.82)!important;
      transform:translateY(-1px)!important;
    }
    body > .rev-audio-widget .rev-audio-toggle:focus-visible{
      outline:2px solid rgba(229,194,141,.95)!important;outline-offset:3px!important;
    }
    body > .rev-audio-widget .rev-audio-glyph{
      display:grid!important;place-items:center!important;flex:0 0 30px!important;
      width:30px!important;height:30px!important;border:1px solid rgba(222,190,139,.55)!important;
      border-radius:50%!important;color:#e5c28d!important;font-size:19px!important;
    }
    body > .rev-audio-widget .rev-audio-copy{
      display:flex!important;flex:1!important;min-width:0!important;flex-direction:column!important;gap:3px!important;
    }
    body > .rev-audio-widget .rev-audio-copy strong{
      color:#f5ead8!important;font-size:11px!important;line-height:1.2!important;
      font-weight:700!important;letter-spacing:.04em!important;
    }
    body > .rev-audio-widget .rev-audio-copy small{
      color:rgba(240,226,204,.78)!important;font-size:9px!important;line-height:1.3!important;
    }
    body > .rev-audio-widget .rev-audio-state{
      flex:0 0 auto!important;color:#e5c28d!important;font-size:9px!important;
      font-weight:700!important;letter-spacing:.08em!important;text-transform:uppercase!important;
    }
    body > .rev-audio-widget audio[data-rev-background-audio]{display:none!important}
    @media(max-width:620px){
      body > .rev-audio-widget[data-rev-audio-widget]{top:66px!important;right:22px!important;width:min(215px,calc(100vw - 48px))!important;max-width:215px!important}
      body > .rev-audio-widget .rev-audio-toggle{min-height:46px!important;padding:7px 9px!important;gap:8px!important}
      body > .rev-audio-widget .rev-audio-glyph{width:26px!important;height:26px!important;flex-basis:26px!important}
      body > .rev-audio-widget .rev-audio-copy strong{font-size:10px!important}
      body > .rev-audio-widget .rev-audio-copy small{font-size:8px!important}
      body > .rev-audio-widget .rev-audio-state{font-size:8px!important}
    }
    @media(prefers-reduced-motion:reduce){body > .rev-audio-widget .rev-audio-toggle{transition:none!important}}
  `;
  document.head.appendChild(style);

  const modal = document.getElementById('modal');
  let currentAudio = null;
  let currentButton = null;
  let currentWidget = null;
  const boundAudio = new WeakSet();

  function paint(button, audio, blocked = false) {
    if (!button || !audio) return;
    const playing = !audio.paused && !audio.ended;
    const label = button.querySelector('[data-rev-audio-state]');
    button.setAttribute('aria-pressed', playing ? 'true' : 'false');
    button.setAttribute('aria-label', playing
      ? 'Mettre en pause la musique d’ambiance, volume 15 %'
      : 'Lancer la musique d’ambiance, volume 15 %');
    if (label) label.textContent = playing ? 'Pause' : (blocked ? 'Cliquer pour écouter' : 'Écouter');
  }

  function promoteWidget(widget) {
    if (!widget) return null;
    if (widget.parentElement !== document.body) document.body.appendChild(widget);
    widget.hidden = false;
    widget.style.display = 'block';
    return widget;
  }

  function prepare(widget) {
    promoteWidget(widget);
    const audio = widget?.querySelector('[data-rev-background-audio]');
    const button = widget?.querySelector('.rev-audio-toggle');
    if (!audio || !button) return null;
    currentWidget = widget;
    currentAudio = audio;
    currentButton = button;
    audio.loop = true;
    audio.volume = 0.15;
    audio.preload = 'auto';
    if (!boundAudio.has(audio)) {
      boundAudio.add(audio);
      audio.addEventListener('play', () => paint(button, audio));
      audio.addEventListener('pause', () => paint(button, audio));
      audio.addEventListener('ended', () => paint(button, audio));
      audio.addEventListener('error', () => paint(button, audio, true));
    }
    paint(button, audio);
    return { audio, button };
  }

  function stopAudio(reset = true) {
    const audio = currentAudio;
    const button = currentButton;
    const widget = currentWidget;
    if (audio) {
      audio.pause();
      if (reset) {
        try { audio.currentTime = 0; } catch (_) { /* metadata not ready */ }
      }
      paint(button, audio);
    }
    if (widget?.parentElement === document.body) widget.remove();
    currentAudio = null;
    currentButton = null;
    currentWidget = null;
    document.querySelectorAll('body > .rev-audio-widget[data-rev-audio-widget]').forEach(node => node.remove());
  }

  function playAudio(widget) {
    const refs = prepare(widget);
    if (!refs) return;
    refs.audio.volume = 0.15;
    refs.audio.loop = true;
    try {
      const promise = refs.audio.play();
      if (promise && typeof promise.then === 'function') {
        promise.then(() => paint(refs.button, refs.audio)).catch(() => paint(refs.button, refs.audio, true));
      }
    } catch (error) {
      paint(refs.button, refs.audio, true);
      console.warn('LYS V213: le navigateur attend un clic pour lire la musique.', error);
    }
  }

  function getCurrentRevolutionWidget() {
    if (!modal || modal.hidden || modal.getAttribute('aria-hidden') === 'true') return null;
    const reader = modal.querySelector('.reader.reader-revolution-mode');
    return reader?.querySelector('[data-rev-audio-widget]') || null;
  }

  // Le lecteur est promu hors de la zone sticky : il ne peut plus etre recouvert
  // par .rev-story-column, les chapitres ou la vignette visuelle.
  document.addEventListener('click', event => {
    const button = event.target?.closest?.('body > .rev-audio-widget .rev-audio-toggle');
    if (!button) return;
    const widget = button.closest('[data-rev-audio-widget]');
    const refs = prepare(widget);
    if (!refs) return;
    event.preventDefault();
    event.stopPropagation();
    if (typeof event.stopImmediatePropagation === 'function') event.stopImmediatePropagation();

    if (!refs.audio.paused && !refs.audio.ended) {
      refs.audio.pause();
      paint(refs.button, refs.audio);
      return;
    }
    refs.audio.volume = 0.15;
    refs.audio.loop = true;
    try {
      const promise = refs.audio.play();
      if (promise && typeof promise.then === 'function') {
        promise.then(() => paint(refs.button, refs.audio)).catch(() => paint(refs.button, refs.audio, true));
      }
    } catch (error) {
      paint(refs.button, refs.audio, true);
      console.warn('LYS V213: lecture a demarrer apres interaction.', error);
    }
  }, true);

  if (typeof window.openTopic === 'function' && !window.openTopic.__lysV213AudioWrapped) {
    const originalOpenTopic = window.openTopic;
    const wrappedOpenTopic = function () {
      const result = originalOpenTopic.apply(this, arguments);
      const widget = getCurrentRevolutionWidget();
      if (widget) {
        promoteWidget(widget);
        playAudio(widget);
      } else {
        stopAudio(true);
      }
      return result;
    };
    wrappedOpenTopic.__lysV213AudioWrapped = true;
    window.openTopic = wrappedOpenTopic;
  }

  if (modal) {
    const closeObserver = new MutationObserver(() => {
      if (modal.hidden || modal.getAttribute('aria-hidden') === 'true') stopAudio(true);
    });
    closeObserver.observe(modal, { attributes:true, attributeFilter:['hidden','aria-hidden'] });
  }

  document.addEventListener('click', event => {
    if (event.target?.closest?.('#modal [data-close]')) stopAudio(true);
  }, true);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && modal && !modal.hidden) stopAudio(true);
  }, true);
  window.addEventListener('pagehide', () => stopAudio(true));
})();
