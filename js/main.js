// =========================================================
// Dinusha Dhananjaya – main JavaScript
// =========================================================
{
  // 1. SERVICES – edit this list to change the cards on the page
  const services = [
    { title: "Video & motion", text: "Stories that move people.",
      items: ["Video editing", "Motion graphics", "Filming & photography", "Reels, Shorts & YouTube videos"] },
    { title: "Design & content", text: "A brand that looks professional everywhere.",
      items: ["Graphic design & logos", "Social media content", "Digital content creation", "Social media management"] },
    { title: "Growth & AI", text: "Smart tools to grow your business online.",
      items: ["Marketing", "AI content & tools", "Automation", "Business growth support"] },
  ];

  // 2. Put the services into the page
  document.getElementById("serviceList").innerHTML = services.map(s => `
    <div class="service reveal">
      <h3>${s.title}</h3>
      <p>${s.text}</p>
      <ul>${s.items.map(i => `<li>${i}</li>`).join("")}</ul>
    </div>`).join("");


  // 3. Mobile menu open / close
  const menuBtn = document.getElementById("menuBtn");
  const menu = document.getElementById("menu");
  menuBtn.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  menu.addEventListener("click", e => {
    if (e.target.tagName === "A") menu.classList.remove("open");
  });

  // 4. Play videos only when they are on screen (saves data and battery)
  const videoWatcher = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const v = entry.target;
      if (entry.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
  }, { threshold: 0.4 });
  document.querySelectorAll("video").forEach(v => videoWatcher.observe(v));

  // 5. Fade sections in when you scroll to them
  document.querySelectorAll("section h2, .about img, .card").forEach(el => el.classList.add("reveal"));
  const revealWatcher = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        revealWatcher.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach(el => revealWatcher.observe(el));

  // 6. Current year in the footer
  document.getElementById("year").textContent = new Date().getFullYear();
}
