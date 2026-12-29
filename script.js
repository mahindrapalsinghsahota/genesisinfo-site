document.addEventListener("DOMContentLoaded", () => {
  const OWNER_EMAIL = "subhashkhabbas12@gmail.com";

  // Set current year in footer
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Dismissible announcement bar
  const announcementBar = document.getElementById("announcementBar");
  const closeAnnouncement = document.getElementById("closeAnnouncement");
  if (announcementBar && closeAnnouncement) {
    closeAnnouncement.addEventListener("click", () => {
      announcementBar.classList.add("hidden");
    });
  }

  // Sticky header shadow on scroll
  const siteHeader = document.getElementById("siteHeader");
  const toggleHeaderShadow = () => {
    if (!siteHeader) return;
    siteHeader.classList.toggle("scrolled", window.scrollY > 10);
  };
  toggleHeaderShadow();
  window.addEventListener("scroll", toggleHeaderShadow, { passive: true });

  // Mobile navigation toggle
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.classList.toggle("open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Pre-select service when clicking any CTA with data-service
  const serviceSelect = document.getElementById("service");
  document.querySelectorAll("[data-service]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const selected = trigger.getAttribute("data-service");
      if (serviceSelect && selected) {
        serviceSelect.value = selected;
      }
    });
  });

  // Copy email button
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(OWNER_EMAIL);
        copyEmailBtn.textContent = "Copied!";
        setTimeout(() => {
          copyEmailBtn.textContent = "Copy";
        }, 2000);
      } catch {
        const tempInput = document.createElement("input");
        tempInput.value = OWNER_EMAIL;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
        copyEmailBtn.textContent = "Copied!";
        setTimeout(() => {
          copyEmailBtn.textContent = "Copy";
        }, 2000);
      }
    });
  }

  // Contact form -> opens pre-filled mailto link
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const service = document.getElementById("service").value;
      const message = document.getElementById("message").value.trim();

      if (!name || !email || !message) {
        formStatus.className = "form-status error";
        formStatus.textContent = "Please fill in your name, email, and project details.";
        return;
      }

      const subject = `Genesis infos Inquiry: ${service}`;
      const bodyLines = [
        `Hello Genesis infos Team,`,
        ``,
        `Name: ${name}`,
        `Email: ${email}`,
        phone ? `Phone / WhatsApp: ${phone}` : null,
        `Service Needed: ${service}`,
        ``,
        `Details:`,
        message,
        ``,
        `Sent from genesisinfo.online`
      ].filter((line) => line !== null);

      const mailtoUrl = `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join("\n"))}`;

      formStatus.className = "form-status success";
      formStatus.textContent = "Opening your email app with your inquiry ready to send...";

      window.location.href = mailtoUrl;
    });
  }

  // Hide mobile sticky CTA bar when contact section is visible
  const mobileCtaBar = document.getElementById("mobileCtaBar");
  const contactSection = document.getElementById("contact");
  if (mobileCtaBar && contactSection && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      ([entry]) => {
        mobileCtaBar.classList.toggle("hidden", entry.isIntersecting);
      },
      { threshold: 0.15 }
    );
    observer.observe(contactSection);
  }
});
