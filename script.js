function handleSubmit(event) {
  event.preventDefault();
  document.getElementById('contact-form').reset();
  document.getElementById('form-msg').style.display = 'block';
}
