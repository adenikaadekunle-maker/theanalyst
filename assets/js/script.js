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
