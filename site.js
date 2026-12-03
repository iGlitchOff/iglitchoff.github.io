const watch = document.querySelector('.watch');

watch?.addEventListener('toggle', () => {
  if (!watch.open || watch.querySelector('iframe')) return;

  const player = document.createElement('iframe');
  player.src = 'https://player.kick.com/iGlitchOff';
  player.title = 'Canal de iGlitchOff en Kick';
  player.allow = 'autoplay; fullscreen; picture-in-picture';
  player.allowFullscreen = true;
  watch.querySelector('[data-kick-player]').prepend(player);
});

for (const clip of document.querySelectorAll('[data-premiere]')) {
  const premiere = Date.parse(clip.dataset.premiere);
  if (Date.now() >= premiere) {
    clip.href = clip.dataset.video;
    clip.querySelector('[data-premiere-date]').hidden = true;
  }
}
