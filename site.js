'use strict';

const trailer = document.querySelector('#trailer');
trailer.addEventListener('click', event => {
  // file:// cannot supply the HTTP referrer required by the YouTube player.
  if (location.protocol === 'file:' || event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  const player = document.createElement('iframe');
  player.title = 'Trzy przeprawy — zwiastun Gildii Bobrów';
  player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  player.referrerPolicy = 'strict-origin-when-cross-origin';
  player.allowFullscreen = true;
  player.src = 'https://www.youtube-nocookie.com/embed/CGuISaV9OXk?autoplay=1&playsinline=1&rel=0';
  trailer.replaceWith(player);
  player.focus();
});

const download = document.querySelector('.download');
const get = document.querySelector('#get');
const toggle = download.querySelector('button');
const menu = document.querySelector('#systems');
const choices = [...menu.querySelectorAll('a')];
const device = navigator.userAgentData?.platform || navigator.platform;
const os = /Android|iPhone|iPad|CrOS/i.test(navigator.userAgent) ? '' :
  /^Win/i.test(device) ? 'Windows' : /^Linux( x86_64)?$/i.test(device) ? 'Linux' : '';

function showChoices(open) {
  menu.hidden = !open;
  toggle.setAttribute('aria-expanded', String(open));
  if (open) choices[0].focus({preventScroll:true});
}

toggle.hidden = false;
toggle.addEventListener('click', () => showChoices(menu.hidden));
if (os) {
  get.href = choices.find(a => a.dataset.os === os).href;
  document.querySelector('#platform').textContent = os + ' x64';
  get.addEventListener('click', () => showChoices(false));
} else {
  get.addEventListener('click', event => {
    event.preventDefault();
    showChoices(menu.hidden);
  });
}
menu.addEventListener('click', () => { showChoices(false); toggle.focus(); });
document.addEventListener('pointerdown', event => {
  if (!download.contains(event.target)) showChoices(false);
});
document.addEventListener('focusin', event => {
  if (!download.contains(event.target)) showChoices(false);
});
download.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !menu.hidden) {
    showChoices(false);
    toggle.focus();
  } else if (['ArrowDown', 'ArrowUp'].includes(event.key)) {
    event.preventDefault();
    if (menu.hidden) return showChoices(true);
    const index = choices.indexOf(document.activeElement);
    choices[(index + (event.key === 'ArrowDown' ? 1 : -1) + choices.length) % choices.length].focus();
  }
});
