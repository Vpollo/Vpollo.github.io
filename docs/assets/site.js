// Directory links work under GitHub Pages at any base path. Also allow opening
// the files directly from Finder without a web server.
if (location.protocol === 'file:') {
  for (const link of document.querySelectorAll('a[href^="."][href$="/"]')) {
    link.href += 'index.html';
  }
}

const menu = document.querySelector('.menu');
const navigation = document.querySelector('.navigation');
menu.hidden = false;

function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
}

menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') === 'false');
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) closeMenu();
});
navigation.addEventListener('focusout', event => {
  if (!navigation.contains(event.relatedTarget)) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});
window.addEventListener('pageshow', closeMenu);

const lightbox = document.querySelector('#lightbox');
if (lightbox && typeof lightbox.showModal === 'function') {
  const photos = Array.from(document.querySelectorAll('.gallery a'));
  const image = lightbox.querySelector('img');
  const counter = lightbox.querySelector('.counter');
  let current = 0;

  function showPhoto(index) {
    current = (index + photos.length) % photos.length;
    const photo = photos[current];
    image.alt = photo.querySelector('img').alt;
    image.src = photo.href;
    counter.textContent = (current + 1) + ' / ' + photos.length;
  }

  photos.forEach((photo, index) => {
    photo.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      showPhoto(index);
      lightbox.showModal();
    });
  });
  lightbox.querySelector('.previous').addEventListener('click', () => showPhoto(current - 1));
  lightbox.querySelector('.next').addEventListener('click', () => showPhoto(current + 1));
  lightbox.querySelector('.close').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') showPhoto(current - 1);
    if (event.key === 'ArrowRight') showPhoto(current + 1);
  });

  let start;
  lightbox.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  lightbox.addEventListener('touchend', event => {
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      showPhoto(current + (dx < 0 ? 1 : -1));
    }
    start = null;
  });
}
