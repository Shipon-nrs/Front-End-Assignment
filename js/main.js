'use strict';

// Keep the hero stable until the visitor chooses a slide.
bootstrap.Carousel.getOrCreateInstance(document.getElementById('heroSlides'), {
  interval: false,
  ride: false
});

const navigation = document.getElementById('mainNav');
navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    if (window.innerWidth < 992 && navigation.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(navigation).hide();
    }
  });
});

const articles = [
  'A streamlined safeguarding process helps organisations maintain clear responsibilities, consistent records and timely follow-ups for their members.',
  'Identify your safeguarding responsibilities, assign a point of contact and regularly review your procedures with your team.',
  'A flexible membership model can help sporting organisations simplify renewals, understand member needs and improve engagement.'
];
document.getElementById('articleModal').addEventListener('show.bs.modal', (event) => {
  const trigger = event.relatedTarget;
  if (!trigger) return;
  document.getElementById('articleTitle').textContent =
    trigger.closest('.blog-card').querySelector('h3').textContent;
  document.getElementById('articleBody').textContent = articles[Number(trigger.dataset.article)];
});

document.getElementById('registerForm').addEventListener('submit', (event) => {
  event.preventDefault();
  document.getElementById('registerStatus').textContent =
    'Form validated. Registration is a frontend demo and has not been sent.';
});

document.getElementById('subscribeForm').addEventListener('submit', (event) => {
  event.preventDefault();
  document.getElementById('subscribeStatus').textContent =
    'Email validated. Subscription is a frontend demo.';
});
