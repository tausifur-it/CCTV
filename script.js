// ========== NAVBAR ACTIVE LINK & MOBILE TOGGLE ==========
document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.getElementById("navToggle");
  const nav = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-link");

  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      nav.classList.toggle("open");
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
    });
  });

  // ========== SMOOTH SCROLL (if browser doesn't already support it) ==========
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (href && href.startsWith("#")) {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  });

  // ========== SET CURRENT YEAR IN FOOTER ==========
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // ========== TESTIMONIAL SLIDER ==========
  const slider = document.getElementById("testimonialSlider");
  const testimonials = slider ? slider.querySelectorAll(".testimonial-card") : [];
  const prevBtn = document.getElementById("prevTestimonial");
  const nextBtn = document.getElementById("nextTestimonial");
  let currentIndex = 0;

  function showTestimonial(index) {
    if (!testimonials.length) return;
    testimonials.forEach((card, i) => {
      card.classList.toggle("active", i === index);
    });
  }

  function nextTestimonial() {
    if (!testimonials.length) return;
    currentIndex = (currentIndex + 1) % testimonials.length;
    showTestimonial(currentIndex);
  }

  function prevTestimonialHandler() {
    if (!testimonials.length) return;
    currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
    showTestimonial(currentIndex);
  }

  if (nextBtn) nextBtn.addEventListener("click", nextTestimonial);
  if (prevBtn) prevBtn.addEventListener("click", prevTestimonialHandler);

  if (testimonials.length) {
    showTestimonial(currentIndex);
    setInterval(nextTestimonial, 7000); // Auto-slide every 7s
  }

  // ========== FAQ ACCORDION ==========
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");

    if (question && answer) {
      question.addEventListener("click", () => {
        const isActive = item.classList.contains("active");

        // Close all items
        faqItems.forEach((otherItem) => {
          otherItem.classList.remove("active");
          const otherAnswer = otherItem.querySelector(".faq-answer");
          if (otherAnswer) {
            otherAnswer.style.maxHeight = null;
          }
        });

        // Toggle current
        if (!isActive) {
          item.classList.add("active");
          answer.style.maxHeight = answer.scrollHeight + "px";
        } else {
          item.classList.remove("active");
          answer.style.maxHeight = null;
        }
      });
    }
  });

  // ========== SIMPLE FORM VALIDATION ==========
  function handleFormValidation(form) {
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let isValid = true;

      const requiredFields = form.querySelectorAll("input[required], textarea[required], select[required]");
      requiredFields.forEach((field) => {
        field.classList.remove("input-error");
        if (!field.value.trim()) {
          isValid = false;
          field.classList.add("input-error");
        }
      });

      const phoneField = form.querySelector('input[type="tel"]');
      if (phoneField && phoneField.value.trim()) {
        const phoneDigits = phoneField.value.replace(/\D/g, "");
        if (phoneDigits.length < 8) {
          isValid = false;
          phoneField.classList.add("input-error");
        }
      }

      if (!isValid) {
        alert("Please fill all required fields correctly.");
        return;
      }

      // For now, just show a success message.
      alert("Thank you! Your request has been submitted. Our team will contact you shortly.");
      form.reset();
    });
  }

  const contactForm = document.getElementById("contactForm");
  const quickForm = document.getElementById("quickQuoteForm");
  handleFormValidation(contactForm);
  handleFormValidation(quickForm);

  // ========== SERVICE BUTTONS: SCROLL TO CONTACT ==========
  const serviceButtons = document.querySelectorAll(".service-btn");
  const contactSection = document.getElementById("contact");

  serviceButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
});
