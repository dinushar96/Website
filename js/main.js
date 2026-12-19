// =========================================================
// Dinusha Dhananjaya – main JavaScript (version 2)
// =========================================================
{
  // 1. FEATURES – the 4 short points under the big photo
  //    "icon" is a small SVG drawing (path data)
  const features = [
    { title: "7+ years experience", text: "Video, AI, design and motion work since 2018.",
      icon: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>' },
    { title: "A creative team", text: "Skilled minds, one clear vision for your brand.",
      icon: '<circle cx="9" cy="9" r="3"/><circle cx="17" cy="10" r="2.5"/><path d="M3 19c1-3.5 3.5-5 6-5s5 1.5 6 5M15 15c2.5 0 4.5 1.3 5.5 4"/>' },
    { title: "All in one studio", text: "Video, motion, design, AI and social media content.",
      icon: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>' },
    { title: "Work online, worldwide", text: "Reach me on WhatsApp, social media, email or Upwork.",
      icon: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>' },
  ];

  // 2. SERVICES – each tall card: picture, title, short text
  const services = [
    { img: "assets/img/road.jpg", title: "Video editing", text: "Reels, Shorts, YouTube and ads" },
    { img: "assets/img/cap.jpg", title: "Motion graphics", text: "Animated logos, titles, explainers" },
    { img: "assets/img/design.jpg", title: "Graphic design", text: "Logos, brand identity, posts" },
    { img: "assets/img/waterfall.jpg", title: "Filming & photography", text: "Travel, events, products, people" },
    { img: "assets/img/train.jpg", title: "Social media & AI", text: "Content, management, marketing, automation" },
  ];

  // 3. Put the lists into the page
  document.getElementById("featureList").innerHTML = features.map(f => `
    <div class="feature">
      <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">${f.icon}</svg>
      <div><h3>${f.title}</h3><p>${f.text}</p></div>
    </div>`).join("");

  document.getElementById("serviceCards").innerHTML = services.map(s => `
    <article class="card reveal">
      <img src="${s.img}" alt="" loading="lazy">
      <div><h3>${s.title}</h3><p>${s.text}</p></div>
    </article>`).join("");

  document.getElementById("footServices").innerHTML = services.map(s => `<span>${s.title}</span>`).join("");

  // 4. Mobile menu open / close
  const menuBtn = document.getElementById("menuBtn");
  const menu = document.getElementById("menu");
  menuBtn.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  menu.addEventListener("click", e => { if (e.target.tagName === "A") menu.classList.remove("open"); });

  // 5. Dark menu background after you scroll down a little
  const nav = document.getElementById("nav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // 6. Underline the menu link of the section you are looking at
  const links = [...menu.querySelectorAll("a:not(.btn)")];
  const sectionWatcher = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("section[id]").forEach(s => sectionWatcher.observe(s));

  // 7. Fade things in when you scroll to them
  document.querySelectorAll("section h2, .about img, .studio-media").forEach(el => el.classList.add("reveal"));
  const revealWatcher = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("show"); revealWatcher.unobserve(entry.target); }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach(el => revealWatcher.observe(el));

  // 8. Current year in the footer
  document.getElementById("year").textContent = new Date().getFullYear();
}
