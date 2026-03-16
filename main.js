document.addEventListener('DOMContentLoaded', () => {

  // Navbar Scroll & Mobile Menu Toggle
  const navbar = document.querySelector('.navbar');
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
      
      // Stagger nav links in mobile menu
      if(navLinks.classList.contains('active')) {
        gsap.fromTo('.nav-links li', 
          { x: 50, opacity: 0 }, 
          { x: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: 'power2.out' }
        );
      }
    });
  }

  // Register GSAP Scroll Trigger
  gsap.registerPlugin(ScrollTrigger);

  const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!isReducedMotion) {
    
    // 1. All section headings: fade-in + slide up
    gsap.utils.toArray('h2.section-title, .gsap-fade-up').forEach(elem => {
      gsap.fromTo(elem, 
        { y: 40, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.7, ease: "power3.out", 
          scrollTrigger: { trigger: elem, start: "top 85%" }
        }
      );
    });

    // 2. All cards and service blocks: staggered fade-in left/right
    gsap.utils.toArray('.grid-3').forEach(grid => {
      const cards = grid.querySelectorAll('.card');
      if (cards.length > 0) {
        gsap.fromTo(cards, 
          { x: (i) => i % 2 === 0 ? -50 : 50, opacity: 0 }, 
          { x: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out",
            scrollTrigger: { trigger: grid, start: "top 80%" }
          }
        );
      }
    });

    // 3. Blog/Vlog cards: zoom-in fade effect
    gsap.utils.toArray('.blog-card').forEach(card => {
      gsap.fromTo(card,
        { scale: 0.95, opacity: 0, rotationY: 15 },
        { scale: 1, opacity: 1, rotationY: 0, duration: 0.8, stagger: 0.15, ease: "back.out(1.7)",
          scrollTrigger: { trigger: card, start: "top 85%" }
        }
      );
    });

    // 4. Testimonial cards slide in alternating sides
    gsap.utils.toArray('.testimonial-card').forEach((card, i) => {
      gsap.fromTo(card,
        { x: i % 2 === 0 ? -100 : 100, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 85%" },
          onComplete: () => {
            gsap.to(card.querySelectorAll('.stars span'), { opacity: 1, stagger: 0.1, duration: 0.3 });
          }
        }
      );
    });

    // 5. Image gallery/banner sections: scale-up on scroll
    gsap.utils.toArray('.card-img').forEach(img => {
      gsap.fromTo(img,
        { scale: 1.05 },
        { scale: 1, duration: 1.2, ease: "power2.out",
          scrollTrigger: { trigger: img, start: "top 90%" }
        }
      );
    });

    // 6. Food images parallax scroll
    gsap.utils.toArray('.parallax-bg').forEach(bg => {
      gsap.to(bg, {
        yPercent: 40,
        ease: "none",
        scrollTrigger: { trigger: bg.parentElement, start: "top bottom", end: "bottom top", scrub: true }
      });
    });

    // 7. Services Row Alternating Images
    gsap.utils.toArray('.service-row').forEach((row, i) => {
      const img = row.querySelector('.service-image img');
      const text = row.querySelector('.service-text');
      const isEven = i % 2 !== 0; // Check row-reverse logic
      
      if(img && text) {
        gsap.fromTo(img, 
          { x: isEven ? -100 : 100, opacity: 0 },
          { x: 0, opacity: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: row, start: "top 80%" } }
        );
        gsap.fromTo(text, 
          { x: isEven ? 100 : -100, opacity: 0 },
          { x: 0, opacity: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: row, start: "top 80%" } }
        );
        
        // Underline headline anim
        const headline = text.querySelector('.service-headline');
        if(headline) {
          ScrollTrigger.create({
            trigger: row, start: "top 75%",
            onEnter: () => headline.classList.add('anim-underline')
          });
        }
      }
    });

    // 8. Stats count-up
    gsap.utils.toArray('.stats-number').forEach(stat => {
      const target = parseInt(stat.getAttribute('data-target') || 0);
      gsap.fromTo(stat, 
        { innerText: 0 }, 
        { innerText: target, duration: 2, ease: "power1.out", snap: { innerText: 1 },
          scrollTrigger: { trigger: stat, start: "top 85%" }
        }
      );
    });

    // 9. Typewriter effect on load (About page)
    const typewriterElement = document.getElementById('typewriter');
    if (typewriterElement) {
      const text = typewriterElement.getAttribute('data-text');
      typewriterElement.innerHTML = '';
      let i = 0;
      const speed = 50; 
      function typeWriter() {
        if (i < text.length) {
          typewriterElement.innerHTML += text.charAt(i);
          i++;
          setTimeout(typeWriter, speed);
        }
      }
      setTimeout(typeWriter, 500); // start after a small delay
    }

    // 10. Contact form animation
    const formFields = document.querySelectorAll('.contact-form .form-group');
    if (formFields.length > 0) {
      gsap.fromTo(formFields, 
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power3.out", 
          scrollTrigger: { trigger: '.contact-form', start: "top 85%" }
        }
      );
    }
  }

});
