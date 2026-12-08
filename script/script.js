const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');

if (navToggle && nav) {
  // Άνοιγμα / Κλείσιμο με κλικ στο κουμπί
  navToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    nav.classList.toggle('active');
  });

  // Κλείσιμο όταν πατάει ο χρήστης ΕΚΤΟΣ του μενού
  document.addEventListener('click', (e) => {
    if (nav.classList.contains('active') && !nav.contains(e.target) && !navToggle.contains(e.target)) {
      nav.classList.remove('active');
    }
  });

  // Κλείσιμο όταν πατηθεί κάποιος σύνδεσμος (link)
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('active');
    });
  });
}

document.getElementById('current-year').textContent = new Date().getFullYear();

document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll(".counter");
  let animated = false;

  const startCounters = () => {
    counters.forEach((counter) => {
      const target = +counter.getAttribute("data-target");
      const duration = 2000; // Διάρκεια animation (2 δευτερόλεπτα)
      const stepTime = 20;
      const steps = duration / stepTime;
      const increment = target / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          counter.innerText = target;
          clearInterval(timer);
        } else {
          counter.innerText = Math.ceil(current);
        }
      }, stepTime);
    });
  };

  // Ενεργοποίηση animation με το scroll
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !animated) {
          startCounters();
          animated = true;
        }
      });
    },
    { threshold: 0.3 }
  );

  const targetSection = document.querySelector(".counter-cards-grid");
  if (targetSection) {
    observer.observe(targetSection);
  }
});

// LIGHTBOX / GALLERY MODAL
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('imageModal');
  const modalImg = document.getElementById('modalImg');
  const captionText = document.getElementById('lightboxCaption');
  const closeBtn = document.querySelector('.lightbox-close');
  const galleryItems = document.querySelectorAll('.gallery-item');

  // Όταν πατηθεί ένα gallery item
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const title = item.querySelector('.gallery-overlay span');
      
      modal.style.display = 'block';
      modalImg.src = img.src;
      captionText.innerHTML = title ? title.innerText : img.alt;
    });
  });

  // Κλείσιμο με το X
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modal.style.display = 'none';
    });
  }

  // Κλείσιμο αν πατήσει ο χρήστης έξω από την εικόνα (στο μαύρο φόντο)
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.style.display = 'none';
    }
  });

  // Κλείσιμο με το πλήκτρο ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'block') {
      modal.style.display = 'none';
    }
  });
});