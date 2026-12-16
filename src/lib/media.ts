export function initMediaAccessibility(root: ParentNode): void {
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const heroVideo = root.querySelector<HTMLVideoElement>('[data-hero-video]');
  const heroToggle = root.querySelector<HTMLButtonElement>('[data-hero-video-toggle]');

  const syncHeroState = (paused: boolean): void => {
    if (!heroVideo) return;
    if (paused) {
      heroVideo.removeAttribute('autoplay');
      heroVideo.pause();
    }
    if (heroToggle) {
      heroToggle.setAttribute('aria-pressed', String(!paused));
      heroToggle.textContent = paused ? 'Play Background Video' : 'Pause Background Video';
    }
  };

  if (heroVideo && reducedMotionQuery.matches) {
    syncHeroState(true);
  }

  reducedMotionQuery.addEventListener('change', (event) => {
    if (event.matches) {
      syncHeroState(true);
    }
  });

  if (heroVideo && heroToggle) {
    heroToggle.addEventListener('click', () => {
      if (heroVideo.paused) {
        void heroVideo.play().catch(() => undefined);
        syncHeroState(false);
      } else {
        heroVideo.pause();
        syncHeroState(true);
      }
    });
  }

  // Fallback lazy loading for below-the-fold videos in browsers without native <video loading="lazy">
  const supportsLazyMedia = Object.hasOwn(HTMLMediaElement.prototype, 'loading');
  if (!supportsLazyMedia) {
    const lazyVideos = root.querySelectorAll<HTMLVideoElement>('video[loading="lazy"]');
    if (lazyVideos.length > 0 && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const video = entry.target as HTMLVideoElement;
            if (video.dataset.preload) {
              const nextPreload = video.dataset.preload;
              if (nextPreload === 'none' || nextPreload === 'metadata' || nextPreload === 'auto') {
                video.preload = nextPreload;
              }
              delete video.dataset.preload;
            }
            video.load();
            obs.unobserve(video);
          }
        },
        { rootMargin: '200px 0px' },
      );

      for (const video of lazyVideos) {
        if (video.hasAttribute('preload') && video.getAttribute('preload') !== 'none') {
          video.dataset.preload = video.getAttribute('preload') ?? 'metadata';
        }
        video.preload = 'none';
        observer.observe(video);
      }
    }
  }
}
