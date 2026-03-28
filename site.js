(() => {
  const reveals = document.querySelectorAll(".reveal");
  const navLinks = document.querySelectorAll(".site-nav a");
  const sections = [...document.querySelectorAll("main section[id]")];

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  reveals.forEach((node) => revealObserver.observe(node));

  const setActiveNav = () => {
    const current = sections.findLast((section) => {
      const rect = section.getBoundingClientRect();
      return rect.top <= 140;
    });

    navLinks.forEach((link) => {
      const active = current && link.getAttribute("href") === `#${current.id}`;
      link.classList.toggle("is-active", Boolean(active));
    });
  };

  setActiveNav();
  window.addEventListener("scroll", setActiveNav, { passive: true });
})();
