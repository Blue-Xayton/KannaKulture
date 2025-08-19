// Kanna‑Kulture static interactions
(function () {
    // Smooth scroll for internal links
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        var targetId = this.getAttribute('href');
        if (!targetId || targetId === '#') return;
        var el = document.querySelector(targetId);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  
    // Footer year
    var y = document.getElementById('year');
    if (y) y.textContent = String(new Date().getFullYear());
  
    // Accordion behavior
    document.querySelectorAll('.accordion-item').forEach(function (item) {
      var trigger = item.querySelector('.accordion-trigger');
      var content = item.querySelector('.accordion-content');
      if (!trigger || !content) return;
      trigger.addEventListener('click', function () {
        var isOpen = trigger.getAttribute('aria-expanded') === 'true';
        trigger.setAttribute('aria-expanded', String(!isOpen));
        content.hidden = isOpen;
      });
    });
  
    // Toast helper
    function showToast(message) {
      var toast = document.getElementById('toast');
      if (!toast) return;
      toast.textContent = message;
      toast.classList.add('show');
      clearTimeout(showToast._t);
      // @ts-ignore
      showToast._t = setTimeout(function () { toast.classList.remove('show'); }, 2500);
    }
  
    // Newsletter form
    var form = document.getElementById('newsletter-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var emailInput = document.getElementById('email');
        var email = emailInput && 'value' in emailInput ? emailInput.value : '';
        var valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        if (!valid) {
          showToast('Please enter a valid email');
          return;
          }
        showToast("Subscribed! We'll send occasional updates and guides.");
        if (emailInput) emailInput.value = '';
      });
    }
  
    // Reveal on scroll
    var revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && revealEls.length) {
      var io = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 });
      revealEls.forEach(function(el) { io.observe(el); });
    } else {
      // Fallback: show immediately
      revealEls.forEach(function(el){ el.classList.add('in'); });
    }
  
    // Subtle parallax for icon cloud
    var cloud = document.querySelector('.icon-cloud');
    if (cloud) {
      window.addEventListener('mousemove', function(e){
        var x = (e.clientX / window.innerWidth - 0.5) * 6;
        var y = (e.clientY / window.innerHeight - 0.5) * 6;
        cloud.style.transform = 'translate(' + (-x) + 'px,' + (-y) + 'px)';
      });
    }
  })();
  