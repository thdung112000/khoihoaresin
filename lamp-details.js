const lampOptions = document.querySelector('.lamp-options');
const lampPreview = document.querySelector('.lamp-preview');
const lampButtons = [...lampOptions.querySelectorAll('button')];

lampButtons.forEach(button => {
  button.addEventListener('click', () => {
    lampButtons.forEach(option => {
      const selected = option === button;
      option.setAttribute('aria-pressed', String(selected));
      document.getElementById(option.getAttribute('aria-controls')).hidden = !selected;
    });
    lampPreview.querySelector(':scope > img').hidden = true;
  });
});
