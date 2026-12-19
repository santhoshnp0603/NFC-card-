/**
 * Interactive actions and inline video playback for V Dhamotharan's NFC digital business card.
 */
const CARD_ACTIONS = {
  phone: {
    badge: 'Connect',
    title: 'Phone',
    body: '+91 98401 94074',
    copyText: '9840194074',
    linkText: 'Call Now',
    href: 'tel:+919840194074',
  },
  email: {
    badge: 'Connect',
    title: 'Email',
    body: 'addcorp12@gmail.com',
    copyText: 'addcorp12@gmail.com',
    linkText: 'Send Email',
    href: 'mailto:addcorp12@gmail.com',
  },
  website: {
    badge: 'Connect',
    title: 'Website',
    body: 'https://addcorpsteel.com/',
    copyText: 'https://addcorpsteel.com/',
    linkText: 'Visit Website',
    href: 'https://addcorpsteel.com/',
  },
};

function formatDuration(seconds) {
  if (!Number.isFinite(seconds) || seconds <= 0) return null;
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

(function initCard() {
  const modal = document.getElementById('action-modal');
  const backdrop = modal.querySelector('.modal-backdrop');
  const closeBtn = document.getElementById('modal-close');
  const badgeEl = document.getElementById('modal-badge');
  const titleEl = document.getElementById('modal-title');
  const bodyEl = document.getElementById('modal-body');
  const primaryLink = document.getElementById('modal-primary-link');
  const copyBtn = document.getElementById('modal-copy-btn');

  let activeCopyText = '';

  function openModal(actionKey) {
    const config = CARD_ACTIONS[actionKey];
    if (!config) return;

    badgeEl.textContent = config.badge;
    titleEl.textContent = config.title;
    bodyEl.textContent = config.body;
    primaryLink.textContent = config.linkText;
    primaryLink.href = config.href;
    activeCopyText = config.copyText;
    copyBtn.textContent = 'Copy';

    modal.hidden = false;
    closeBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
  }

  document.querySelectorAll('[data-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(btn.getAttribute('data-action'));
    });
  });

  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', closeModal);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });

  copyBtn.addEventListener('click', async () => {
    if (!activeCopyText) return;
    try {
      await navigator.clipboard.writeText(activeCopyText);
      copyBtn.textContent = 'Copied!';
      setTimeout(() => {
        copyBtn.textContent = 'Copy';
      }, 1500);
    } catch {
      copyBtn.textContent = 'Ready';
    }
  });

  // Inline Video Playback
  const videoEl = document.getElementById('company-video');
  const playTrigger = document.getElementById('video-play-trigger');
  const videoMeta = document.querySelector('.video-card-meta');
  const durationEl = document.getElementById('video-duration');

  if (videoEl && playTrigger) {
    const startPlayback = () => {
      playTrigger.hidden = true;
      videoEl.hidden = false;
      videoEl.play().catch(() => {
        // Fallback if browser blocks autoplay with audio: controls remain visible
      });
    };

    playTrigger.addEventListener('click', startPlayback);
    if (videoMeta) {
      videoMeta.addEventListener('click', () => {
        if (!playTrigger.hidden) startPlayback();
      });
    }

    videoEl.addEventListener('loadedmetadata', () => {
      const formatted = formatDuration(videoEl.duration);
      if (formatted && durationEl) {
        durationEl.textContent = formatted;
      }
    });
  }
})();
