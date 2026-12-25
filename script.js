'use strict';

const root = document.documentElement;
const themeButton = document.querySelector('#toggle-dark');
const systemTheme = matchMedia('(prefers-color-scheme: dark)');

function syncTheme() {
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : systemTheme.matches;
  themeButton.setAttribute('aria-pressed', String(dark));
}

themeButton.addEventListener('click', () => {
  const next = themeButton.getAttribute('aria-pressed') === 'true' ? 'light' : 'dark';
  root.dataset.theme = next;
  syncTheme();
  try {
    localStorage.setItem('theme', next);
  } catch {
    // The toggle still works on this page when storage is unavailable.
  }
});
systemTheme.addEventListener?.('change', syncTheme);
syncTheme();
themeButton.hidden = false;

function setupHeader() {
  const header = document.querySelector('.mast');
  const button = document.querySelector('#mobile-menu-btn');
  const nav = document.querySelector('#navigation');
  const narrow = matchMedia('(max-width: 48rem)');

  function toggleMenu(open) {
    button.setAttribute('aria-expanded', String(open));
    button.querySelector('span').textContent = open ? 'Close' : 'Menu';
  }

  function closeOutside(event) {
    if (!header.contains(event.target)) toggleMenu(false);
  }

  button.addEventListener('click', () => toggleMenu(button.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) toggleMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      toggleMenu(false);
      button.focus();
    }
  });
  document.addEventListener('focusin', closeOutside);
  document.addEventListener('pointerdown', closeOutside);
  narrow.addEventListener?.('change', () => toggleMenu(false));
  window.addEventListener('hashchange', () => toggleMenu(false));

  // The drawer is out of flow, so opening it never changes the anchor offset.
  button.hidden = false;
  root.classList.add('enhanced');
  const measure = () => root.style.setProperty('--bar-height', header.offsetHeight + 'px');
  measure();
  if ('ResizeObserver' in window) new ResizeObserver(measure).observe(header);
  else window.addEventListener('resize', measure);
}

function setupArchive(button) {
  const archive = document.getElementById(button.getAttribute('aria-controls'));
  const label = button.querySelector('span');
  const closedText = label.textContent;
  function expand(open) {
    archive.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
    label.textContent = open ? 'Show fewer' : closedText;
  }
  button.addEventListener('click', () => expand(archive.hidden));
  window.addEventListener('hashchange', () => {
    if (location.hash === '#archive') {
      expand(true);
      archive.scrollIntoView();
    }
  });
  button.hidden = false;
  expand(location.hash === '#archive');
}

function setupCopy(button) {
  if (!navigator.clipboard?.writeText) return;
  const address = document.querySelector('.email a');
  const feedback = document.querySelector('#copy-status');
  button.hidden = false;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(address.textContent);
      feedback.textContent = 'Email address copied.';
    } catch {
      feedback.textContent = 'Select the email address above to copy it.';
    }
  });
}

function setupContact(form) {
  const button = form.querySelector('button[type="submit"]');
  const label = button.querySelector('span');
  const status = form.querySelector('#form-status');
  const error = form.querySelector('#form-error');
  let pending = false;

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (pending) return;
    pending = true;
    const submitted = new FormData(form);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    button.disabled = true;
    label.textContent = 'Sending…';
    status.textContent = 'Sending message…';
    error.textContent = '';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: submitted,
        headers: { Accept: 'application/json' },
        signal: controller.signal
      });
      if (!response.ok) {
        status.textContent = '';
        error.textContent = 'Your message was not sent. Please try again or email me directly.';
        return;
      }

      const current = new FormData(form);
      const unchanged = [...submitted].every(([name, value]) => current.get(name) === value);
      if (unchanged) form.reset();
      status.textContent = unchanged ? 'Message sent. Thank you!' : 'Message sent. Your recent edits are still here.';
    } catch {
      status.textContent = '';
      error.textContent = 'Delivery could not be confirmed. Your draft is still here. Try again or email me directly.';
    } finally {
      clearTimeout(timeout);
      pending = false;
      button.disabled = false;
      label.textContent = 'Send message';
    }
  });
}

setupHeader();
const archiveButton = document.querySelector('#show-all');
if (archiveButton) setupArchive(archiveButton);
const copyButton = document.querySelector('#copy-email');
if (copyButton) setupCopy(copyButton);
const contactForm = document.querySelector('#contact-form');
if (contactForm && window.fetch && window.AbortController) setupContact(contactForm);
