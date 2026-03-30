const menuBtn = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

if (menuBtn && nav) {
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// Scroll reveal animations
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

revealEls.forEach(el => io.observe(el));

// Animated counters using requestAnimationFrame
const counters = document.querySelectorAll('[data-counter]');
let counterStarted = false;

const animateCounters = () => {
  if (counterStarted) return;
  counterStarted = true;

  counters.forEach(counter => {
    const target = Number(counter.dataset.counter);
    const duration = 1300;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(target * eased);
      counter.textContent = target >= 1000 ? value.toLocaleString() : value;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        counter.textContent = target >= 1000 ? target.toLocaleString() : target;
      }
    };

    requestAnimationFrame(step);
  });
};

const hero = document.querySelector('.hero');
if (hero) {
  const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
        heroObserver.disconnect();
      }
    });
  }, { threshold: 0.35 });

  heroObserver.observe(hero);
}

// Simulated async form submit with success state
const form = document.getElementById('enquiryForm');
const status = document.getElementById('formStatus');

if (form && status) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      status.textContent = 'Please complete all fields before submitting.';
      status.style.color = '#ffb78a';
      form.reportValidity();
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    status.textContent = 'Submitting your enquiry...';
    status.style.color = '#b9d3c3';

    await new Promise(resolve => setTimeout(resolve, 1300));

    status.textContent = 'Thanks — your enquiry was sent successfully. We will contact you shortly.';
    status.style.color = '#44d68f';
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send Enquiry';
    form.reset();
  });
}
