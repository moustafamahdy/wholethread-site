/* Plays the how-to video while it is on screen and pauses it when it scrolls away.
   First-party, no network requests. Skipped when the visitor prefers reduced motion. */
(function () {
  var video = document.querySelector('video[data-autoplay-on-scroll]');
  if (!video || !('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  new IntersectionObserver(function (entries) {
    /* Browsers disagree on isIntersecting below the threshold, so compare the ratio itself. */
    if (entries[0].intersectionRatio >= 0.5) {
      /* play() rejects when the browser blocks autoplay; the controls remain usable. */
      video.play().catch(function () {});
    } else {
      video.pause();
    }
  }, { threshold: 0.5 }).observe(video);
})();
