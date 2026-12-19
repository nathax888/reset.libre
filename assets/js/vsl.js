/* Témoignage vidéo : l'iframe YouTube (mode confidentialité renforcée) n'est chargée qu'au clic */
(function () {
  var box = document.querySelector('.yt-video');
  var btn = box && box.querySelector('.yt-poster');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + box.getAttribute('data-yt') + '?autoplay=1&rel=0';
    f.title = 'Témoignage vidéo d\'un client accompagné';
    f.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture; fullscreen');
    f.setAttribute('allowfullscreen', '');
    box.appendChild(f);
    btn.remove();
  });
})();
