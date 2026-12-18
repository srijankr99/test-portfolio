// case-video.js: looping muted videos (case study figures and experiment tiles).
//  - video.gif (case study figures) and video[data-loop] (experiment tiles) play only while on screen,
//    and start again from the first frame each time they come into view, so the opening always shows.
//  - Under prefers-reduced-motion they never autoplay: the poster shows. Case study figures get a Play button.
export function initCaseVideo() {
  const videos = [...document.querySelectorAll('video.gif, video[data-loop]')];
  if (!videos.length) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  videos.forEach((v) => {
    const fig = v.classList.contains('gif');
    let btn = null;
    if (fig) {
      const wrap = document.createElement('div');
      wrap.className = 'vid';
      v.parentNode.insertBefore(wrap, v);
      wrap.appendChild(v);
      btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'vid__play'; btn.textContent = 'Play animation';
      btn.addEventListener('click', () => { v.dataset.wanted = '1'; v.currentTime = 0; v.play().catch(() => {}); btn.hidden = true; });
      wrap.appendChild(btn);
    }
    const sync = () => {
      if (reduce.matches) { v.removeAttribute('autoplay'); v.pause(); v.dataset.wanted = ''; if (btn) btn.hidden = false; }
      else { v.dataset.wanted = '1'; if (btn) btn.hidden = true; }
    };
    sync();
    reduce.addEventListener?.('change', sync);
  });

  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const v = e.target;
      if (e.isIntersecting) {
        if (!v.dataset.wanted) continue;
        if (v.dataset.seen) v.currentTime = 0;
        v.dataset.seen = '1';
        v.play().catch(() => {});
      } else {
        v.pause();
        if (v.dataset.seen) v.dataset.seen = '2';
      }
    }
  }, { threshold: 0.25 });
  videos.forEach((v) => io.observe(v));
}