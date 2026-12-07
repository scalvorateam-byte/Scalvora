(() => {
  const videos = [...document.querySelectorAll('.web-video-card video[data-src]')];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const load = video => {
    if (video.src) return;
    video.src = video.dataset.src;
    video.load();
  };
  if (!('IntersectionObserver' in window)) {
    videos.forEach(video => { load(video); if (!reducedMotion) video.play().catch(() => {}); });
    return;
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const video = entry.target;
      if (entry.isIntersecting) {
        load(video);
        if (!reducedMotion) video.play().catch(() => {});
      } else {
        video.pause();
      }
    }
  }, { rootMargin: '120px 0px', threshold: 0.12 });
  videos.forEach(video => observer.observe(video));
})();
