const navToggle = document.getElementById('nav-toggle');
const navLinks = document.querySelectorAll('.nav-links a');
const destinationLinks = document.querySelectorAll('.explore-link');
const destinationModal = document.getElementById('destination-modal');
const destinationModalTitle = document.getElementById('destination-modal-title');
const destinationModalImage = document.getElementById('destination-modal-image');
const destinationModalSummary = document.getElementById('destination-modal-summary');
const destinationModalIncludes = document.getElementById('destination-modal-includes');
const modalCloseButtons = document.querySelectorAll('[data-close-modal]');

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navToggle.checked = false;
  });
});

const openDestinationModal = (link) => {
  const includes = (link.dataset.includes || '')
    .split('|')
    .map((item) => item.trim())
    .filter(Boolean);

  destinationModalTitle.textContent = link.dataset.destination || 'Destination';
  destinationModalImage.src = link.dataset.image || '';
  destinationModalImage.alt = link.dataset.alt || '';
  destinationModalSummary.textContent = link.dataset.summary || '';
  destinationModalIncludes.innerHTML = includes.map((item) => `<li>${item}</li>`).join('');

  destinationModal.classList.add('is-open');
  destinationModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
};

const closeDestinationModal = () => {
  destinationModal.classList.remove('is-open');
  destinationModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
};

destinationLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    openDestinationModal(link);
  });
});

modalCloseButtons.forEach((button) => {
  button.addEventListener('click', closeDestinationModal);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && destinationModal.classList.contains('is-open')) {
    closeDestinationModal();
  }
});
