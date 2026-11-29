const form = document.querySelector('input#name-input');
const span = document.querySelector('span#name-output');
form.addEventListener('input', event => {
  if (event.target.value.trim() === '') {
    span.textContent = 'Anonymous';
    return;
  }
  span.textContent = event.target.value.trim();
});
