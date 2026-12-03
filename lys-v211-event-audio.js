/* LYS V211 — fond musical réservé au dossier de la Révolution française. */
(() => {
  'use strict';

  const eventData = typeof D !== 'undefined' ? D['Révolution française'] : null;
  if (!eventData || typeof eventData.deepDescriptionHtml !== 'string') {
    console.error('LYS V211 : le dossier Révolution française V209 est introuvable.');
    return;
  }

  const marker = '<div class="rev-scene-topline">';
  const widgetHtml = `
    <div class="rev-audio-widget" data-rev-audio-widget>
      <button class="rev-audio-toggle" type="button" aria-pressed="false" aria-label="Lancer la musique d’ambiance, volume 10 %">
        <span class="rev-audio-glyph" aria-hidden="true">♫</span>
        <span class="rev-audio-copy"><strong>Ambiance musicale</strong><small>Assassin’s Creed Unity · 10 %</small></span>
        <span class="rev-audio-state" data-rev-audio-state>Écouter</span>
      </button>
      <audio data-rev-background-audio src="assets/audio/revolution-francaise-ambiance.mp3" preload="none" loop playsinline></audio>
    </div>`;

  if (!eventData.deepDescriptionHtml.includes('data-rev-audio-widget')) {
    if (!eventData.deepDescriptionHtml.includes(marker)) {
      console.error('LYS V211 : point d’insertion audio introuvable dans le scrollytelling.');
      return;
    }
    eventData.deepDescriptionHtml = eventData.deepDescriptionHtml.replace(marker, widgetHtml + marker);
  }

  const style = document.createElement('style');
  style.id = 'lys-v211-event-audio-style';
  style.textContent = `
    #modal .reader.reader-revolution-mode .rev-audio-widget{
      position:absolute;z-index:8;top:76px;right:clamp(20px,5vw,88px);
      max-width:min(310px,calc(100vw - 40px));
      font-family:"DM Sans",sans-serif;
    }
    #modal .reader.reader-revolution-mode .rev-audio-toggle{
      display:flex;align-items:center;gap:11px;width:100%;min-height:54px;
      padding:9px 13px;border:1px solid rgba(224,196,151,.36);border-radius:13px;
      color:#f5ead8;background:rgba(7,14,23,.72);backdrop-filter:blur(14px);
      box-shadow:0 10px 28px rgba(0,0,0,.24);cursor:pointer;text-align:left;
      transition:background .2s ease,border-color .2s ease,transform .2s ease;
    }
    #modal .reader.reader-revolution-mode .rev-audio-toggle:hover{
      background:rgba(19,31,45,.88);border-color:rgba(231,199,148,.7);transform:translateY(-1px);
    }
    #modal .reader.reader-revolution-mode .rev-audio-glyph{
      display:grid;place-items:center;flex:0 0 30px;width:30px;height:30px;
      border:1px solid rgba(222,190,139,.45);border-radius:50%;color:#e5c28d;font-size:19px;
    }
    #modal .reader.reader-revolution-mode .rev-audio-copy{display:flex;flex:1;min-width:0;flex-direction:column;gap:3px}
    #modal .reader.reader-revolution-mode .rev-audio-copy strong{font-size:11px;line-height:1.2;font-weight:700;letter-spacing:.04em}
    #modal .reader.reader-revolution-mode .rev-audio-copy small{color:rgba(240,226,204,.68);font-size:9px;line-height:1.3}
    #modal .reader.reader-revolution-mode .rev-audio-state{
      flex:0 0 auto;color:#e5c28d;font-size:9px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;
    }
    @media(max-width:620px){
      #modal .reader.reader-revolution-mode .rev-audio-widget{top:62px;right:14px;max-width:215px}
      #modal .reader.reader-revolution-mode .rev-audio-toggle{min-height:46px;padding:7px 9px;gap:8px}
      #modal .reader.reader-revolution-mode .rev-audio-glyph{width:26px;height:26px;flex-basis:26px}
      #modal .reader.reader-revolution-mode .rev-audio-copy strong{font-size:10px}
      #modal .reader.reader-revolution-mode .rev-audio-copy small{font-size:8px}
    }
    @media(prefers-reduced-motion:reduce){#modal .reader.reader-revolution-mode .rev-audio-toggle{transition:none}}
  `;
  document.head.appendChild(style);

  const modal = document.getElementById('modal');
  const reader = document.getElementById('reader');
  let currentWidget = null;
  let currentAudio = null;
  let currentButton = null;
  let currentState = null;

  const paintState = (playing, blocked = false) => {
    if (!currentButton) return;
    const label = currentButton.querySelector('[data-rev-audio-state]');
    currentButton.setAttribute('aria-pressed', playing ? 'true' : 'false');
    currentButton.setAttribute('aria-label', playing
      ? 'Mettre en pause la musique d’ambiance, volume 10 %'
      : 'Lancer la musique d’ambiance, volume 10 %');
    if (label) label.textContent = playing ? 'Pause' : (blocked ? 'Cliquer pour écouter' : 'Écouter');
  };

  const stopCurrent = (reset = true) => {
    if (currentAudio) {
      currentAudio.pause();
      if (reset) {
        try { currentAudio.currentTime = 0; } catch (_) {}
      }
    }
    paintState(false);
    currentWidget = null;
    currentAudio = null;
    currentButton = null;
    currentState = null;
  };

  const bindWidget = widget => {
    if (widget === currentWidget) return;
    stopCurrent();
    const audio = widget.querySelector('[data-rev-background-audio]');
    const button = widget.querySelector('.rev-audio-toggle');
    if (!audio || !button) return;

    currentWidget = widget;
    currentAudio = audio;
    currentButton = button;
    currentState = { attempted: true };
    audio.loop = true;
    audio.volume = 0.10;

    audio.addEventListener('play', () => paintState(true));
    audio.addEventListener('pause', () => paintState(false));
    audio.addEventListener('volumechange', () => { if (Math.abs(audio.volume - 0.10) > 0.001) audio.volume = 0.10; });

    button.addEventListener('click', async () => {
      audio.volume = 0.10;
      if (!audio.paused) {
        audio.pause();
        return;
      }
      try {
        await audio.play();
        paintState(true);
      } catch (error) {
        paintState(false, true);
        console.warn('LYS V211 : lecture audio à démarrer par clic.', error);
      }
    });

  };

  const startInOpenGesture = widget => {
    bindWidget(widget);
    if (!currentAudio || currentWidget !== widget) return;
    currentAudio.volume = 0.10;
    const attempt = currentAudio.play();
    if (attempt && typeof attempt.then === 'function') {
      attempt.then(() => paintState(true)).catch(() => paintState(false, true));
    }
  };

  const sync = () => {
    const isOpen = modal && !modal.hidden && modal.getAttribute('aria-hidden') !== 'true';
    const revolutionReader = modal?.querySelector('.reader.reader-revolution-mode');
    const widget = isOpen && revolutionReader ? reader?.querySelector('[data-rev-audio-widget]') : null;
    if (widget) bindWidget(widget);
    else if (currentWidget) stopCurrent();
  };

  // Intercepte l’ouverture du dossier dans la même action utilisateur que le clic.
  // Cela permet l’autoplay autorisé par le navigateur, contrairement à un démarrage
  // uniquement déclenché depuis un MutationObserver (où l’autoplay peut être bloqué).
  if (typeof openTopic === 'function' && !openTopic.__lysV211AudioWrapped) {
    const originalOpenTopic = openTopic;
    const wrappedOpenTopic = function () {
      const result = originalOpenTopic.apply(this, arguments);
      const isRevolutionOpen = modal && !modal.hidden && modal.querySelector('.reader.reader-revolution-mode');
      const widget = isRevolutionOpen ? reader?.querySelector('[data-rev-audio-widget]') : null;
      if (widget) startInOpenGesture(widget);
      else if (currentWidget) stopCurrent();
      return result;
    };
    wrappedOpenTopic.__lysV211AudioWrapped = true;
    openTopic = wrappedOpenTopic;
  }

  if (modal) {
    const observer = new MutationObserver(sync);
    observer.observe(modal, {subtree:true, childList:true, attributes:true, attributeFilter:['hidden','aria-hidden','class']});
    sync();
  }

  document.addEventListener('click', event => {
    if (event.target.closest?.('#modal [data-close]')) stopCurrent();
  }, true);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && modal && !modal.hidden) stopCurrent();
  }, true);
  window.addEventListener('pagehide', () => stopCurrent());
})();
