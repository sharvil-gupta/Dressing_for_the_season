document.addEventListener('click', async (event) => {
  const button = event.target.closest('button[data-copy]');
  if (!button) return;

  const snippet = button.closest('.snippet').querySelector('pre');
  try {
    await navigator.clipboard.writeText(snippet.textContent);
    button.textContent = 'Copied';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(snippet);
    selection.removeAllRanges();
    selection.addRange(range);
    button.textContent = 'Selected';
  }
  window.clearTimeout(button.copyTimeout);
  button.copyTimeout = window.setTimeout(() => {
    button.textContent = 'Copy';
  }, 1800);
});
