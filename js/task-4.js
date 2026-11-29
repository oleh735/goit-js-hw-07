const formInput = document.querySelector('.login-form');
const result = {};
formInput.addEventListener('submit', event => {
  event.preventDefault();
  const formData = new FormData(event.target);
  const passwordInput = formData.get('password');
  const emailInput = formData.get('email');
  if (passwordInput.length === 0 || emailInput.length === 0) {
    console.log('All form fields must be filled in');
    return;
  }
  result.password = passwordInput.trim();
  result.email = emailInput.trim();
  event.target.reset();
  console.log(result);
});
