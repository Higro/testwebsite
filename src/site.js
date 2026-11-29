// Colour swatches: switch the hero bottle to the chosen finish.
(function () {
  var swatches = document.querySelectorAll('.swatch');
  var media = document.querySelector('.hero-media');
  if (!swatches.length || !media) return;
  var photo = media.querySelector('img.photo');
  var bottle = media.querySelector('.bottle');
  var heroImage = media.getAttribute('data-hero-image');
  var names = document.querySelectorAll('[data-finish-name]');

  swatches.forEach(function (btn) {
    btn.addEventListener('click', function () {
      swatches.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
      names.forEach(function (n) { n.textContent = btn.dataset.name; });
      var img = btn.dataset.image;
      if (img) {
        photo.src = img;
        photo.alt = btn.dataset.name;
        photo.hidden = false;
        bottle.hidden = true;
      } else if (heroImage) {
        photo.src = heroImage;
        photo.hidden = false;
        bottle.hidden = true;
      } else {
        bottle.style.setProperty('--bottle', btn.dataset.color);
        photo.hidden = true;
        bottle.hidden = false;
      }
    });
  });
})();
