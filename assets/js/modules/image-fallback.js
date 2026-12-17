// image-fallback.js: tries a chain of image sources until one loads.
// Usage in HTML:  <img src="first.jpg" data-fallbacks="second.jpg|third.svg" alt="...">
// (Separate fallbacks with "|". Put a local placeholder last so something always shows.)

// Optional images: <img data-optional ...> inside a <figure>. If the file is missing, the
// figure (and the small label heading right before it) is hidden instead of showing a
// placeholder. Drop the file in later and it appears.
function hideOptional(img) {
  const fig = img.closest('figure') || img;
  fig.hidden = true;
  const prev = fig.previousElementSibling;
  if (prev && prev.matches('h3.t-label')) prev.hidden = true;
}

export function initImageFallback() {
  document.querySelectorAll('img[data-optional]').forEach((img) => {
    img.addEventListener('error', () => hideOptional(img));
    if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) hideOptional(img);
  });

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
