// Silent preview clips are loaded only when their visible instance needs them.
const loopMedia = {
  'assets/midnight-target-practice-loop.mp4': [960,540],
  'assets/satisfying-top-down-24fps-loop.mp4': [1920,1080],
  'assets/schock-103-109-loop.mp4': [960,540],
  'assets/stylized-rock-1-loop.mp4': [1920,1080],
  'assets/stylized-rock-2-loop.mp4': [1920,1080],
  'assets/unitura-38-44-loop.mp4': [960,540],
  'assets/unitura-thumbnail-loop.mp4': [1280,720]
};
const reduceAnimation = matchMedia('(prefers-reduced-motion: reduce)');
function loopPoster(src) { return src.replace(/-loop\.mp4$/, '-poster.jpg'); }
function mediaMarkup(src, alt, className = '') {
  if (!loopMedia[src]) return `<img class="${className}" src="${esc(src)}" alt="${esc(alt)}" loading="lazy">`;
  if (reduceAnimation.matches) return `<img class="${className}" src="${loopPoster(src)}" alt="${esc(alt)}" loading="lazy">`;
  const [width,height] = loopMedia[src];
  return `<video class="animation-video ${className}" data-animation-src="${src}" poster="${loopPoster(src)}" width="${width}" height="${height}" muted loop playsinline preload="none" aria-label="${esc(alt)}"></video>`;
}
let refreshAnimationPlayback = () => {};
function startAnimationPlayback() {
  const videos = new Set();
  const visible = new WeakMap();
  function allowed(video) {
    const slide = video.closest('.slide');
    const viewer = document.querySelector('#lightbox');
    return !document.hidden && visible.get(video) && !video.closest('[hidden], .viewer-source-hidden') &&
      (!slide || slide.classList.contains('active')) &&
      (!viewer?.open || (viewer.contains(video) && !viewer.closing)) &&
      (!video.closest('dialog') || video.closest('dialog').open);
  }
  function update(video) {
    if (!video.isConnected) { observer.unobserve(video); videos.delete(video); video.pause(); return; }
    const active = allowed(video);
    if (video.matches('.animation-video')) {
      if (!active || reduceAnimation.matches) { video.pause(); return; }
      video.muted = true;
      if (!video.getAttribute('src')) video.src = video.dataset.animationSrc;
      if (video.paused) video.play().catch(() => {});
    } else if (!active) video.pause();
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) { visible.set(entry.target, entry.isIntersecting && entry.intersectionRatio > 0.01); update(entry.target); }
  }, {threshold: [0, 0.01]});
  function register() {
    document.querySelectorAll('video').forEach(video => {
      if (!videos.has(video)) { videos.add(video); observer.observe(video); }
    });
    videos.forEach(update);
  }
  refreshAnimationPlayback = register;
  new MutationObserver(register).observe(document.body, {subtree:true,childList:true,attributes:true,attributeFilter:['class','hidden','open']});
  document.addEventListener('visibilitychange', register);
  reduceAnimation.addEventListener('change', register);
  register();
}
async function prepareViewerMedia(dialog, src, alt, thumbnail, request) {
  const old = dialog.querySelector('img, video');
  if (old.tagName === 'VIDEO') old.pause();
  const isVideo = Boolean(loopMedia[src]) && !reduceAnimation.matches;
  let media;
  if (isVideo) {
    media = document.createElement('video');
    const [width,height] = loopMedia[src];
    Object.assign(media,{width,height,muted:true,loop:true,playsInline:true,preload:'none',poster:loopPoster(src)});
    media.className = 'animation-video';
    media.dataset.animationSrc = src;
    media.setAttribute('aria-label',alt);
    // Keep the preview at the same point when it moves into the viewer.
    const time = thumbnail.tagName === 'VIDEO' ? thumbnail.currentTime : 0;
    media.addEventListener('loadedmetadata',()=>{if(time < media.duration)media.currentTime=time;},{once:true});
  } else {
    media = new Image();
    media.src = loopMedia[src] ? loopPoster(src) : src;
    media.alt = alt;
    await media.decode().catch(() => {});
  }
  if (dialog.imageRequest !== request) return null;
  old.replaceWith(media);
  return media;
}
