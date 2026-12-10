(() => {
  const html = document.documentElement;
  const themeControl = document.querySelector('[data-theme-switch]');
  const buttons = document.querySelectorAll('[data-theme-choice]');

  function setTheme(theme) {
    html.dataset.theme = theme;
    buttons.forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.themeChoice === theme));
    });
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content', theme === 'dark' ? '#121212' : '#ffffff'
    );
  }

  setTheme(html.dataset.theme === 'dark' ? 'dark' : 'light');
  buttons.forEach(button => button.addEventListener('click', () => {
    const theme = button.dataset.themeChoice;
    setTheme(theme);
    try { localStorage.setItem('portfolio-theme', theme); } catch {}
  }));
  if (themeControl) themeControl.hidden = false;

  const formatTime = seconds => {
    if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
    const whole = Math.floor(seconds);
    return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
  };

  document.querySelectorAll('[data-video-player]').forEach(player => {
    const video = player.querySelector('video');
    const overlayPlay = player.querySelector('[data-video-overlay-play]');
    const controls = player.querySelector('[data-video-controls]');
    const toggle = player.querySelector('[data-video-toggle]');
    const playIcon = toggle.querySelector('[data-icon-play]');
    const pauseIcon = toggle.querySelector('[data-icon-pause]');
    const currentTime = player.querySelector('[data-video-current]');
    const duration = player.querySelector('[data-video-duration]');
    const progress = player.querySelector('[data-video-progress]');
    const mute = player.querySelector('[data-video-mute]');
    const volumeIcon = mute.querySelector('[data-icon-volume]');
    const mutedIcon = mute.querySelector('[data-icon-muted]');

    const syncPlayback = () => {
      const playing = !video.paused && !video.ended;
      playIcon.hidden = playing;
      pauseIcon.hidden = !playing;
      overlayPlay.hidden = playing;
      toggle.setAttribute('aria-label', playing ? 'Pause introduction video' : 'Play introduction video');
    };
    const syncProgress = () => {
      const total = Number.isFinite(video.duration) ? video.duration : 0;
      const percent = total > 0 ? Math.min(100, (video.currentTime / total) * 100) : 0;
      currentTime.textContent = formatTime(video.currentTime);
      duration.textContent = formatTime(total);
      progress.value = String(percent);
      progress.disabled = total <= 0;
      progress.style.setProperty('--video-progress', `${percent}%`);
      progress.setAttribute('aria-valuetext', `${formatTime(video.currentTime)} of ${formatTime(total)}`);
    };
    const syncVolume = () => {
      volumeIcon.hidden = video.muted;
      mutedIcon.hidden = !video.muted;
      mute.setAttribute('aria-pressed', String(video.muted));
      mute.setAttribute('aria-label', video.muted ? 'Unmute video' : 'Mute video');
    };
    const togglePlayback = () => {
      if (video.paused || video.ended) video.play().catch(() => {});
      else video.pause();
    };

    video.controls = false;
    video.preload = 'metadata';
    controls.hidden = false;
    overlayPlay.hidden = false;
    toggle.addEventListener('click', togglePlayback);
    overlayPlay.addEventListener('click', togglePlayback);
    video.addEventListener('click', togglePlayback);
    video.addEventListener('play', syncPlayback);
    video.addEventListener('pause', syncPlayback);
    video.addEventListener('ended', syncPlayback);
    video.addEventListener('loadedmetadata', syncProgress);
    video.addEventListener('durationchange', syncProgress);
    video.addEventListener('timeupdate', syncProgress);
    video.addEventListener('seeked', syncProgress);
    progress.addEventListener('input', () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        video.currentTime = video.duration * Number(progress.value) / 100;
      }
    });
    mute.addEventListener('click', () => { video.muted = !video.muted; });
    video.addEventListener('volumechange', syncVolume);
    syncPlayback();
    syncProgress();
    syncVolume();
  });

  const carousel = document.querySelector('[data-project-carousel]');
  const prev = document.querySelector('[data-project-prev]');
  const next = document.querySelector('[data-project-next]');
  const controls = document.querySelector('[data-project-controls]');
  if (!carousel || !prev || !next || !controls) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  function updateControls() {
    const max = Math.max(0, carousel.scrollWidth - carousel.clientWidth);
    const atStart = carousel.scrollLeft <= 1;
    const atEnd = carousel.scrollLeft >= max - 1;
    // aria-disabled keeps the focused control in the tab order at an endpoint.
    prev.setAttribute('aria-disabled', String(atStart));
    next.setAttribute('aria-disabled', String(atEnd));
    controls.hidden = max <= 1;
  }

  function move(direction) {
    const button = direction < 0 ? prev : next;
    if (button.getAttribute('aria-disabled') === 'true') return;
    const width = carousel.querySelector('li').getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(carousel).columnGap) || 0;
    carousel.scrollBy({
      left: direction * (width + gap),
      behavior: reducedMotion.matches ? 'auto' : 'smooth'
    });
  }

  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  carousel.addEventListener('scroll', updateControls, { passive: true });
  carousel.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    move(event.key === 'ArrowRight' ? 1 : -1);
  });
  if ('ResizeObserver' in window) {
    new ResizeObserver(updateControls).observe(carousel);
  } else {
    window.addEventListener('resize', updateControls);
  }
  updateControls();
})();
