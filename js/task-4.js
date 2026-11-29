const formInput = document.querySelector('.login-form');
const result = {};
formInput.addEventListener('submit', event => {
  event.preventDefault();
  const formData = new FormData(event.target);
  const passwordInput = formData.get('password').trim();
  const emailInput = formData.get('email').trim();
  if (passwordInput.length === 0 || emailInput.length === 0) {
    alert('All form fields must be filled in');
    return;
  }
  result.password = passwordInput.trim();
  result.email = emailInput.trim();
  event.target.reset();
  console.log(result);
});
