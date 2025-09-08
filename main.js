document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();

  // Simulate form submission
  alert('Thank you! Your message has been sent.');

  // Reset form
  this.reset();
});
