const serviceSelect = document.querySelector('#service-select');
document.querySelectorAll('.service').forEach(card => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.service').forEach(item => item.classList.remove('selected'));
    card.classList.add('selected');
    serviceSelect.value = card.dataset.service;
    document.querySelector('#book').scrollIntoView({behavior:'smooth'});
  });
});
document.querySelector('#booking-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = data.get('name').trim();
  document.querySelector('#form-message').textContent =
    `Thank you, ${name}. Your ${data.get('service')} request has been filled in. This demo does not yet send or store bookings online.`;
  event.currentTarget.reset();
  document.querySelectorAll('.service').forEach(item => item.classList.remove('selected'));
});
