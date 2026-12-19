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
    { title: "Short-Form Video Editing", text: "Scroll-stopping edits with clean captions.",
      tags: ["Reels", "Shorts", "TikTok", "YouTube"],
      icon: '<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10.5 9.5v5l4-2.5z"/>' },
    { title: "On-Location Filming", text: "Shot and edited on site, with a cinematic eye.",
      tags: ["Hotels", "Restaurants", "Events", "Travel"],
      icon: '<path d="M3 8.5h3.5L8.5 6h7l2 2.5H21V19H3z"/><circle cx="12" cy="13" r="3.5"/>' },
    { title: "Motion Graphics & Video Ads", text: "Movement that makes your brand stand out.",
      tags: ["Logo animation", "Titles", "Explainers", "Promos"],
      icon: '<circle cx="15" cy="12" r="5.5"/><path d="M2.5 8h5M1.5 12h5M2.5 16h5"/>' },
    { title: "Brand Design", text: "A clean, strong look for your brand everywhere.",
      tags: ["Logos", "Brand identity", "Social posts", "Thumbnails"],
      icon: '<path d="M12 3 3 21h18z"/><circle cx="12" cy="14" r="2.2"/>' },
    { title: "AI Content Creation", text: "Fresh AI visuals made fast for your brand.",
      tags: ["AI images", "Product visuals", "AI video ads"],
      icon: '<path d="M12 3v3M12 18v3M3 12h3M18 12h3"/><rect x="6.5" y="6.5" width="11" height="11" rx="2.5"/><path d="M10 14.5 12 9.5l2 5M10.7 13h2.6"/>' },
    { title: "Websites & Automation", text: "Smart pages and tools that grow your business.",
      tags: ["Landing pages", "AI chatbots", "Growth plans"],
      icon: '<rect x="2.5" y="4" width="19" height="14" rx="2.5"/><path d="M2.5 8h19M8 21h8M12 18v3"/><path d="m9 12.5-1.5 1.5L9 15.5M15 12.5l1.5 1.5-1.5 1.5"/>' },
  ];

  // 3. Put the lists into the page
  document.getElementById("featureList").innerHTML = features.map(f => `
    <div class="feature">
      <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">${f.icon}</svg>
      <div><h3>${f.title}</h3><p>${f.text}</p></div>
    </div>`).join("");

  document.getElementById("serviceCards").innerHTML = services.map((s, i) => `
    <article class="svc reveal">
      <div class="svc-top">
        <span class="svc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s.icon}</svg></span>
        <span class="svc-num">0${i + 1}</span>
      </div>
      <h3>${s.title}</h3>
      <p>${s.text}</p>
      <ul>${s.tags.map(t => `<li>${t}</li>`).join("")}</ul>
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
