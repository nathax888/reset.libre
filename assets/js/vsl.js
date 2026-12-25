/* Témoignages vidéo : rien n'est chargé avant le clic.
   data-yt  : iframe YouTube (mode confidentialité renforcée)
   data-src : vidéo hébergée sur le site */
(function () {
  var boxes = document.querySelectorAll('.yt-video');
  Array.prototype.forEach.call(boxes, function (box) {
    var btn = box.querySelector('.yt-poster');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var el;
      if (box.hasAttribute('data-yt')) {
        el = document.createElement('iframe');
        el.src = 'https://www.youtube-nocookie.com/embed/' + box.getAttribute('data-yt') + '?autoplay=1&rel=0';
        el.title = box.getAttribute('data-title') || 'Témoignage vidéo';
        el.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture; fullscreen');
        el.setAttribute('allowfullscreen', '');
      } else {
        el = document.createElement('video');
        el.src = box.getAttribute('data-src');
        el.setAttribute('controls', '');
        el.setAttribute('playsinline', '');
        el.setAttribute('preload', 'auto');
        el.setAttribute('poster', btn.querySelector('img').getAttribute('src'));
        el.setAttribute('aria-label', box.getAttribute('data-title') || 'Témoignage vidéo');
      }
      box.appendChild(el);
      btn.remove();
      if (el.play) { var p = el.play(); if (p && p.catch) p.catch(function () {}); }
    });
  });
})();
