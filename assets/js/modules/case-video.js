// case-video.js: looping muted videos on a case study (video.gif elements).
//  - They play only while on screen (IntersectionObserver), so nothing runs off screen.
//  - Under prefers-reduced-motion they never autoplay: the poster shows, with a Play button to start one on request.
export function initCaseVideo() {
  const videos = [...document.querySelectorAll('video.gif')];
  if (!videos.length) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  videos.forEach((v) => {
    const wrap = document.createElement('div');
    wrap.className = 'vid';
    v.parentNode.insertBefore(wrap, v);
    wrap.appendChild(v);
    v.dataset.wanted = '';
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'vid__play'; btn.textContent = 'Play animation';
    btn.addEventListener('click', () => { v.dataset.wanted = '1'; v.play().catch(() => {}); btn.hidden = true; });
    wrap.appendChild(btn);
    const sync = () => {
      if (reduce.matches) { v.removeAttribute('autoplay'); v.pause(); btn.hidden = false; v.dataset.wanted = ''; }
      else { btn.hidden = true; v.dataset.wanted = '1'; }
    };
    sync();
    reduce.addEventListener?.('change', sync);
  });

  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const v = e.target;
      if (e.isIntersecting && v.dataset.wanted) v.play().catch(() => {});
      else v.pause();
    }
  }, { threshold: 0.25 });
  videos.forEach((v) => io.observe(v));
}