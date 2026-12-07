// 1. Current / Proposed switch on the specimen journey
const journey = document.querySelector('.journey');
const buttons = journey.querySelectorAll('[data-show]');
buttons.forEach((button) => {
  button.addEventListener('click', () => {
    journey.dataset.view = button.dataset.show;
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
  });
});

// 2. Copy email button (stays hidden if JavaScript is off)
const copyButton = document.querySelector('[data-copy]');
const copyStatus = document.querySelector('.copy-status');
copyButton.hidden = false;
copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(copyButton.dataset.copy);
    copyStatus.textContent = 'Email address copied';
  } catch {
    copyStatus.textContent = 'Could not copy. Select the address above instead.';
  }
});

// 3. Light / dark mode (remembers the visitor's choice)
const root = document.documentElement;
const modeButton = document.querySelector('.mode');
const themeColour = document.querySelector('meta[name="theme-color"]');
function labelMode() {
  const light = root.dataset.mode === 'light';
  modeButton.querySelector('span').textContent = light ? 'Dark mode' : 'Light mode';
  themeColour.content = light ? '#ffffff' : '#10213a';
}
labelMode();
modeButton.addEventListener('click', () => {
  root.dataset.mode = root.dataset.mode === 'light' ? 'dark' : 'light';
  labelMode();
  try { localStorage.setItem('mode', root.dataset.mode); } catch {}
});

// 4. Contact form (sends to Formspree without leaving the page)
const form = document.querySelector('.form');
const formStatus = form.querySelector('.form-status');
const sendButton = form.querySelector('button');
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  sendButton.disabled = true;
  sendButton.textContent = 'Sending';
  formStatus.textContent = '';
  formStatus.classList.remove('bad');
  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) throw new Error('Formspree returned ' + response.status);
    form.reset();
    formStatus.textContent = 'Message sent. Thank you, I will reply by email.';
  } catch {
    formStatus.classList.add('bad');
    formStatus.textContent = 'Your message was not sent. Please try again, or email adenikaadekunle@gmail.com.';
  }
  sendButton.disabled = false;
  sendButton.textContent = 'Send message';
});
