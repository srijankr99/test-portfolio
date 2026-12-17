// image-fallback.js: tries a chain of image sources until one loads.
// Usage in HTML:  <img src="first.jpg" data-fallbacks="second.jpg|third.svg" alt="...">
// (Separate fallbacks with "|". Put a local placeholder last so something always shows.)

export function initImageFallback() {
  document.querySelectorAll('img[data-fallbacks]').forEach((img) => {
    const queue = img.dataset.fallbacks.split('|').map((s) => s.trim()).filter(Boolean);

    const next = () => {
      const src = queue.shift();
      if (src) img.src = src;
    };

    img.addEventListener('error', next);
    // The image may already have failed before this module ran.
    if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) next();
  });
}
