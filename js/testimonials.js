/* ==========================================================
   Refined Care Services - testimonial slider
   No autoplay (nothing moves unless the visitor asks it to).
   Controls: previous / next buttons, dots, swipe, left/right arrow keys.
   ========================================================== */
(function () {
    'use strict';

    var root = document.querySelector('[data-t-slider]');
    if (!root) return;

    document.documentElement.classList.add('js');

    var slides = Array.prototype.slice.call(root.querySelectorAll('.tSlide'));
    var dots = Array.prototype.slice.call(root.querySelectorAll('.tDot'));
    var prev = root.querySelector('[data-t-prev]');
    var next = root.querySelector('[data-t-next]');
    var count = slides.length;
    var index = 0;

    function show(i) {
        index = (i + count) % count;
        slides.forEach(function (slide, n) {
            var active = n === index;
            slide.classList.toggle('is-active', active);
            slide.setAttribute('aria-hidden', active ? 'false' : 'true');
        });
        dots.forEach(function (dot, n) {
            dot.setAttribute('aria-current', n === index ? 'true' : 'false');
        });
    }

    if (prev) prev.addEventListener('click', function () { show(index - 1); });
    if (next) next.addEventListener('click', function () { show(index + 1); });
    dots.forEach(function (dot, n) {
        dot.addEventListener('click', function () { show(n); });
    });

    root.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft')  { show(index - 1); }
        if (e.key === 'ArrowRight') { show(index + 1); }
    });

    /* swipe on touch screens */
    var startX = null;
    root.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
    root.addEventListener('touchend', function (e) {
        if (startX === null) return;
        var dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 50) show(dx < 0 ? index + 1 : index - 1);
        startX = null;
    }, { passive: true });

    show(0);
})();
