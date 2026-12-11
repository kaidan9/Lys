/* LYS · Bibliothèque vidéo — carrousel continu et lecteur intégré. */
(() => {
  'use strict';

  const root = document.getElementById('video');
  if (!root) return;

  const rawIds = Array.isArray(window.LYS_VIDEO_IDS) ? window.LYS_VIDEO_IDS : [];
  const validIds = [...new Set(rawIds.map(value => String(value).trim()).filter(value => /^[A-Za-z0-9_-]{11}$/.test(value)))];
  const countNode = root.querySelector('#lysVideoCount');
  const lanes = [...root.querySelectorAll('[data-video-track]')];
  const modal = root.querySelector('#lysVideoModal');
  const playerFrame = root.querySelector('#lysVideoPlayerFrame');
  const toggle = root.querySelector('[data-video-motion-toggle]');
  const toggleLabel = root.querySelector('[data-video-motion-label]');
  const carousel = root.querySelector('#lysVideoCarousel');
  let wasPausedBeforeModal = false;

  const cardMarkup = (id, index) => {
    const number = String(index + 1).padStart(3, '0');
    const imageUrl = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
    return `<button class="lys-video-card" type="button" data-video-id="${id}" data-video-index="${index + 1}" aria-label="Lire la vidéo ${number}">
      <span class="lys-video-thumb">
        <img src="${imageUrl}" alt="Miniature de la vidéo ${number}" loading="lazy" decoding="async" referrerpolicy="strict-origin-when-cross-origin">
        <span class="lys-video-play" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M4 2.8c0-.7.8-1.1 1.4-.7l8.1 5a1 1 0 0 1 0 1.7l-8.1 5A.9.9 0 0 1 4 13V2.8Z"/></svg></span>
      </span>
      <span class="lys-video-card-caption"><strong>Vidéo · ${number}</strong><span>Lire dans LYS ↗</span></span>
    </button>`;
  };

  // Répartition en trois rails : chaque identifiant apparaît une seule fois dans la sélection.
  const grouped = [[], [], []];
  validIds.forEach((id, index) => grouped[index % 3].push({ id, index }));
  lanes.forEach((track, laneIndex) => {
    const cards = grouped[laneIndex].map(({ id, index }) => cardMarkup(id, index)).join('');
    // La seconde série rend la transition entre la fin et le début parfaitement continue.
    track.innerHTML = cards + cards.replaceAll('data-video-id=', 'data-loop-copy="true" data-video-id=');
    track.querySelectorAll('[data-loop-copy="true"]').forEach(card => {
      card.setAttribute('aria-hidden', 'true');
      card.tabIndex = -1;
    });
  });
  if (countNode) countNode.textContent = String(validIds.length);

  const setPaused = paused => {
    root.classList.toggle('lys-video-paused', paused);
    if (toggle) toggle.setAttribute('aria-pressed', String(paused));
    if (toggleLabel) toggleLabel.textContent = paused ? 'Reprendre le défilement' : 'Mettre en pause';
    const icon = toggle?.querySelector('.lys-video-motion-icon');
    if (icon) icon.textContent = paused ? '▶' : 'Ⅱ';
  };

  const closePlayer = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    playerFrame.replaceChildren();
    document.body.style.overflow = '';
    setPaused(wasPausedBeforeModal);
  };

  const openPlayer = (id, index) => {
    if (!modal || !playerFrame || !validIds.includes(id)) return;
    wasPausedBeforeModal = root.classList.contains('lys-video-paused');
    setPaused(true);
    const number = String(index).padStart(3, '0');
    playerFrame.replaceChildren();

    // Une page ouverte directement depuis le disque (file://) ne peut pas
    // envoyer de HTTP Referer. YouTube bloque alors le lecteur avec l'erreur 153.
    if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') {
      const notice = document.createElement('div');
      notice.className = 'lys-video-local-warning';
      const kicker = document.createElement('span');
      kicker.className = 'warning-kicker';
      kicker.textContent = 'LECTURE INTÉGRÉE';
      const heading = document.createElement('h4');
      heading.textContent = 'Ouvrez LYS depuis une adresse web';
      const explanation = document.createElement('p');
      explanation.textContent = 'Cette copie de LYS est ouverte directement depuis votre disque (file://). Dans ce mode, le navigateur ne transmet pas à YouTube l’adresse d’origine nécessaire au lecteur intégré. Pour lire les vidéos dans LYS, utilisez le lanceur local fourni avec ce correctif ou ouvrez le site en ligne.';
      const link = document.createElement('a');
      link.href = 'https://kaidan9.github.io/Lys/#video';
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'Ouvrir LYS en ligne';
      notice.append(kicker, heading, explanation, link);
      playerFrame.replaceChildren(notice);
    } else {
      const iframe = document.createElement('iframe');
      iframe.title = `Lecteur LYS — vidéo ${number}`;
      iframe.loading = 'eager';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      const playerOrigin = window.location.origin;
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&modestbranding=1&enablejsapi=1&origin=${encodeURIComponent(playerOrigin)}`;
      playerFrame.replaceChildren(iframe);
    }

    const title = root.querySelector('#lysVideoModalTitle');
    if (title) title.textContent = `Lecture vidéo · ${number}`;
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const closeButton = modal.querySelector('.lys-video-close');
    if (closeButton) closeButton.focus({ preventScroll: true });
  };

  root.addEventListener('click', event => {
    const close = event.target.closest('[data-video-close]');
    if (close) { closePlayer(); return; }
    const card = event.target.closest('.lys-video-card[data-video-id]');
    if (card) {
      openPlayer(card.dataset.videoId, Number(card.dataset.videoIndex) || 0);
    }
  });

  if (toggle) toggle.addEventListener('click', () => {
    setPaused(!root.classList.contains('lys-video-paused'));
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && modal && !modal.hidden) closePlayer();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && modal?.hidden) setPaused(true);
  });

  // Les cartes dupliquées restent cliquables pour assurer une boucle réellement continue.
  // Elles sont retirées de l'ordre de tabulation pour éviter des doublons au clavier.
  if (!validIds.length) {
    if (carousel) carousel.innerHTML = '<p class="lys-video-footnote">Aucune vidéo exploitable n’a été trouvée dans la liste.</p>';
  }
})();
