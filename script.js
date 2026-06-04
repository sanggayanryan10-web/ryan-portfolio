// EmailJS Initialization
emailjs.init("ZmCh1OSlM1CWNqNa9");

// ── NAV SCROLL ──
const nav = document.getElementById('nav');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});
hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// ── SCROLL REVEAL ──
const obs = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      // Stagger children if parent has data-stagger
      if (e.target.dataset.stagger) {
        const children = e.target.children;
        Array.from(children).forEach((child, idx) => {
          setTimeout(() => child.classList.add('visible'), idx * 120);
        });
      }
      e.target.classList.add('visible');
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => obs.observe(el));

// ── CUSTOM CURSOR ──
const dot = document.createElement('div');
dot.className = 'cursor-dot';
const ring = document.createElement('div');
ring.className = 'cursor-ring';
document.body.appendChild(dot);
document.body.appendChild(ring);

let mouseX = 0, mouseY = 0;
let ringX = 0, ringY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  dot.style.left = mouseX + 'px';
  dot.style.top = mouseY + 'px';
});

// Smooth ring follow
function animateRing() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  ring.style.left = ringX + 'px';
  ring.style.top = ringY + 'px';
  requestAnimationFrame(animateRing);
}
animateRing();

// Cursor grows on hoverable elements
document.querySelectorAll('a, button, .tag, .exp-item, .project-card, .hero-stat, .skill-col, .edu-block').forEach(el => {
  el.addEventListener('mouseenter', () => {
    ring.style.width = '56px';
    ring.style.height = '56px';
    ring.style.opacity = '0.25';
    dot.style.transform = 'translate(-50%, -50%) scale(1.8)';
  });
  el.addEventListener('mouseleave', () => {
    ring.style.width = '32px';
    ring.style.height = '32px';
    ring.style.opacity = '0.5';
    dot.style.transform = 'translate(-50%, -50%) scale(1)';
  });
});

// ── COUNTER ANIMATION on hero stats ──
function animateCounter(el, target, suffix = '') {
  let start = 0;
  const duration = 1500;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target + suffix;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start) + suffix;
    }
  }, 16);
}

const statsObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      animateCounter(document.querySelector('.hero-stat:nth-child(1) .hero-stat-num'), 2, '+');
      statsObs.disconnect();
    }
  });
}, { threshold: 0.5 });

const firstStat = document.querySelector('.hero-stat');
if (firstStat) statsObs.observe(firstStat);

// ── CONTACT FORM with EmailJS ──
document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();

  const btn = this.querySelector('button.btn-submit');
  const successMsg = document.getElementById('form-success');
  const errorMsg = document.getElementById('form-error');

  const firstName = this.querySelector('#fname').value.trim();
  const lastName = this.querySelector('#lname').value.trim();
  const email = this.querySelector('#femail').value.trim();
  const service = this.querySelector('#fservice').value;
  const message = this.querySelector('#fmessage').value.trim();

  if (!firstName || !email || !message) {
    errorMsg.style.display = 'block';
    errorMsg.textContent = '✕ Please fill in all required fields.';
    return;
  }

  btn.querySelector('span').textContent = 'Sending...';
  btn.disabled = true;
  errorMsg.style.display = 'none';

  const templateParams = {
    from_name: firstName + ' ' + lastName,
    from_email: email,
    service: service || 'Not specified',
    message: message
  };

  emailjs.send("service_l1c6bck", "template_aqoc7ou", templateParams)
    .then(() => {
      successMsg.style.display = 'block';
      btn.style.display = 'none';
      this.reset();
    }, (error) => {
      errorMsg.style.display = 'block';
      errorMsg.textContent = '✕ Something went wrong. Please email me directly at sanggayanryan10@gmail.com';
      btn.querySelector('span').textContent = 'Send Message →';
      btn.disabled = false;
      console.error('EmailJS error:', error);
    });
});

// ── LIGHTBOX for sheet screenshots ──
const lightbox = document.createElement('div');
lightbox.className = 'lightbox';
lightbox.innerHTML = '<button class="lightbox-close">✕</button><img id="lightbox-img" src="" alt="">';
document.body.appendChild(lightbox);

document.querySelectorAll('.sheet-img-wrap').forEach(wrap => {
  wrap.addEventListener('click', () => {
    const img = wrap.querySelector('.sheet-img');
    document.getElementById('lightbox-img').src = img.src;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});
lightbox.querySelector('.lightbox-close').addEventListener('click', () => {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
});
lightbox.addEventListener('click', e => {
  if (e.target === lightbox) {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }
});

// ── STAR RATING ──
let selectedRating = 0;
document.querySelectorAll('.star').forEach(star => {
  star.addEventListener('mouseover', () => {
    const val = +star.dataset.val;
    document.querySelectorAll('.star').forEach(s => {
      s.classList.toggle('active', +s.dataset.val <= val);
    });
  });
  star.addEventListener('mouseleave', () => {
    document.querySelectorAll('.star').forEach(s => {
      s.classList.toggle('active', +s.dataset.val <= selectedRating);
    });
  });
  star.addEventListener('click', () => {
    selectedRating = +star.dataset.val;
    document.getElementById('fb-rating').value = selectedRating;
    document.querySelectorAll('.star').forEach(s => {
      s.classList.toggle('active', +s.dataset.val <= selectedRating);
    });
  });
});

// ── FEEDBACK FORM with EmailJS ──
const feedbackForm = document.getElementById('feedback-form');
if (feedbackForm) {
  feedbackForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = this.querySelector('button');
    const successMsg = document.getElementById('feedback-success');
    const errorDiv = document.getElementById('feedback-error');
    const name = this.querySelector('#fb-name').value.trim();
    const role = this.querySelector('#fb-role').value.trim();
    const message = this.querySelector('#fb-message').value.trim();
    const rating = document.getElementById('fb-rating').value;

    // Validation
    if (!name || !message) {
      if (errorDiv) { errorDiv.style.display = 'block'; errorDiv.textContent = '✕ Please enter your name and feedback.'; }
      return;
    }
    if (rating === '0' || rating === '') {
      if (errorDiv) { errorDiv.style.display = 'block'; errorDiv.textContent = '✕ Please select a star rating.'; }
      return;
    }
    if (errorDiv) errorDiv.style.display = 'none';

    btn.querySelector('span').textContent = 'Sending...';
    btn.disabled = true;

    const stars = '★'.repeat(parseInt(rating)) + '☆'.repeat(5 - parseInt(rating));

    emailjs.send("service_v4qwnfn", "template_f42abyb", {
      from_name: name,
      from_role: role || 'Portfolio Visitor',
      rating: rating + '/5  ' + stars,
      message: message
    }).then(() => {
      successMsg.style.display = 'block';
      btn.style.display = 'none';
      if (errorDiv) errorDiv.style.display = 'none';
      feedbackForm.reset();
      selectedRating = 0;
      document.querySelectorAll('.star').forEach(s => s.classList.remove('active'));
    }, (error) => {
      if (errorDiv) { errorDiv.style.display = 'block'; errorDiv.textContent = '✕ Something went wrong. Please try again.'; }
      btn.querySelector('span').textContent = 'Submit Feedback →';
      btn.disabled = false;
      console.error('Feedback EmailJS error:', error);
    });
  });
}

// ── CREDENTIALS CAROUSEL ──
(function() {
  const track = document.getElementById('carousel-track');
  if (!track) return;

  const slides = track.querySelectorAll('.carousel-slide');
  const dots = document.querySelectorAll('.carousel-dot');
  const currentEl = document.getElementById('carousel-current');
  const totalEl = document.getElementById('carousel-total');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');

  let current = 0;
  const total = slides.length;
  let autoTimer = null;
  const INTERVAL = 4500;

  // Add progress bar
  const progressWrap = document.createElement('div');
  progressWrap.className = 'carousel-progress';
  const progressBar = document.createElement('div');
  progressBar.className = 'carousel-progress-bar';
  progressWrap.appendChild(progressBar);
  track.closest('.carousel-track-wrap').after(progressWrap);

  if (totalEl) totalEl.textContent = total;

  function goTo(index) {
    current = (index + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
    if (currentEl) currentEl.textContent = current + 1;
    resetProgress();
  }

  function resetProgress() {
    progressBar.style.transition = 'none';
    progressBar.style.width = '0%';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        progressBar.style.transition = `width ${INTERVAL}ms linear`;
        progressBar.style.width = '100%';
      });
    });
  }

  function startAuto() {
    stopAuto();
    autoTimer = setInterval(() => goTo(current + 1), INTERVAL);
    resetProgress();
  }

  function stopAuto() {
    clearInterval(autoTimer);
    progressBar.style.transition = 'none';
    progressBar.style.width = '0%';
  }

  prevBtn && prevBtn.addEventListener('click', () => { goTo(current - 1); startAuto(); });
  nextBtn && nextBtn.addEventListener('click', () => { goTo(current + 1); startAuto(); });

  dots.forEach(dot => {
    dot.addEventListener('click', () => { goTo(+dot.dataset.index); startAuto(); });
  });

  // Pause on hover
  track.closest('.carousel-section').addEventListener('mouseenter', stopAuto);
  track.closest('.carousel-section').addEventListener('mouseleave', startAuto);

  // Touch/swipe support
  let touchStartX = 0;
  track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) { goTo(diff > 0 ? current + 1 : current - 1); startAuto(); }
  });

  goTo(0);
  startAuto();
})();

// ── METRICS COUNTER ANIMATION ──
function animateMetric(el, target, decimals = 0) {
  const suffix = el.querySelector('span') ? el.querySelector('span').textContent : '';
  const spanEl = el.querySelector('span');
  let start = 0;
  const duration = 1800;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = start + (target - start) * eased;
    const formatted = decimals > 0 ? value.toFixed(decimals) : Math.floor(value);
    el.childNodes[0].textContent = formatted;
    if (spanEl) spanEl.textContent = suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

const metricsObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const nums = document.querySelectorAll('.metric-num');
      if (nums[0]) animateMetric(nums[0], 80, 0);
      if (nums[1]) animateMetric(nums[1], 97.41, 2);
      if (nums[2]) {
        // ₱283M+ — just animate the number, prefix handled in HTML
        const el = nums[2];
        const spanEl = el.querySelector('span');
        let val = 0;
        const timer = setInterval(() => {
          val += 6;
          if (val >= 700) { val = 700; clearInterval(timer); }
          el.childNodes[0].textContent = '₱' + val;
          if (spanEl) spanEl.textContent = 'M+';
        }, 18);
      }
      if (nums[3]) animateMetric(nums[3], 100, 0);
      if (nums[4]) animateMetric(nums[4], 3, 0);
      metricsObs.disconnect();
    }
  });
}, { threshold: 0.3 });

const metricsBanner = document.querySelector('.metrics-banner');
if (metricsBanner) metricsObs.observe(metricsBanner);