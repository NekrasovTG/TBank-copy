document.addEventListener('DOMContentLoaded', function() {
  
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const targetTab = button.getAttribute('data-tab');
      
      tabButtons.forEach(btn => btn.classList.remove('active'));
      tabContents.forEach(content => content.classList.remove('active'));
      
      button.classList.add('active');
      const targetContent = document.getElementById(targetTab);
      if (targetContent) {
        targetContent.classList.add('active');
      }
    });
  });

  const slider = document.getElementById('limitSlider');
  const limitValue = document.getElementById('limitValue');

  if (slider && limitValue) {
    slider.addEventListener('input', (e) => {
      const value = parseInt(e.target.value);
      limitValue.textContent = value.toLocaleString('ru-RU');
      
      const min = parseInt(slider.min);
      const max = parseInt(slider.max);
      const percentage = ((value - min) / (max - min)) * 100;
      
      const probabilityFill = document.querySelector('.probability-fill');
      if (probabilityFill) {
        const prob = Math.min(5 + (percentage * 0.5), 90);
        probabilityFill.style.width = prob + '%';
        
        const probText = document.querySelector('.probability-info p strong');
        if (probText) {
          probText.textContent = Math.round(prob) + '%';
        }
      }
    });
  }

  const cardDesigns = document.querySelectorAll('.card-design-option');

  cardDesigns.forEach(design => {
    design.addEventListener('click', () => {
      cardDesigns.forEach(d => d.classList.remove('active'));
      design.classList.add('active');
    });
  });

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href && href !== '#') {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });

  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  document.querySelectorAll('.product-card, .service-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  const phoneInput = document.querySelector('input[type="tel"]');
  if (phoneInput) {
    phoneInput.addEventListener('input', function(e) {
      let value = e.target.value.replace(/\D/g, '');
      
      if (value.length > 0) {
        if (value[0] !== '7') {
          value = '7' + value;
        }
      }
      
      if (value.length > 11) {
        value = value.slice(0, 11);
      }
      
      let formattedValue = '+7';
      if (value.length > 1) {
        formattedValue += ' (' + value.slice(1, 4);
        if (value.length > 4) {
          formattedValue += ') ' + value.slice(4, 7);
          if (value.length > 7) {
            formattedValue += '-' + value.slice(7, 9);
            if (value.length > 9) {
              formattedValue += '-' + value.slice(9, 11);
            }
          }
        }
      }
      
      e.target.value = formattedValue;
    });
  }

  let scrollPosition = 0;
  window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
      header.style.boxShadow = '0 2px 12px rgba(0,0,0,0.08)';
    } else {
      header.style.boxShadow = 'none';
    }
    
    scrollPosition = window.scrollY;
  });

  const primaryButtons = document.querySelectorAll('.btn-primary');
  primaryButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        background: rgba(255,255,255,0.5);
        width: 100px;
        height: 100px;
        margin-left: -50px;
        margin-top: -50px;
        animation: ripple 0.6s;
        pointer-events: none;
      `;
      
      const rect = button.getBoundingClientRect();
      ripple.style.left = e.clientX - rect.left + 'px';
      ripple.style.top = e.clientY - rect.top + 'px';
      
      const oldPosition = button.style.position;
      const oldOverflow = button.style.overflow;
      
      button.style.position = 'relative';
      button.style.overflow = 'hidden';
      
      button.appendChild(ripple);
      
      setTimeout(() => {
        ripple.remove();
        button.style.position = oldPosition;
        button.style.overflow = oldOverflow;
      }, 600);
    });
  });

  const style = document.createElement('style');
  style.textContent = `
    @keyframes ripple {
      from {
        opacity: 1;
        transform: scale(0);
      }
      to {
        opacity: 0;
        transform: scale(4);
      }
    }
  `;
  document.head.appendChild(style);
});
