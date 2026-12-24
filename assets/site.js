// Albero site behaviour: Eco mode, the menus, scope rings, the filing-date checker and the footer year.
{
  const h = document.documentElement,
    KEY = "albero:ecoMode",
    eco = document.getElementById("eco");
  const setEco = (on, save) => {
    h.classList.toggle("eco", on);
    if (eco) {
      eco.setAttribute("aria-pressed", on);
      eco.textContent = on ? "Eco: On" : "Eco: Off";
    }
    if (save)
      try {
        localStorage.setItem(KEY, on ? "on" : "off");
      } catch (e) {}
  };
  setEco(h.classList.contains("eco"));
  if (eco) eco.addEventListener("click", () => setEco(!h.classList.contains("eco"), true));
  const burger = document.getElementById("burger"),
    nav = document.getElementById("nav");
  if (burger)
    burger.addEventListener("click", () => burger.setAttribute("aria-expanded", nav.classList.toggle("open")));
  // "All services" panel: opens on a click, closes on a click elsewhere or the Escape key.
  const more = document.getElementById("more"),
    mega = document.getElementById("mega");
  if (more) {
    const set = (on) => {
      mega.classList.toggle("open", on);
      more.setAttribute("aria-expanded", on);
    };
    more.addEventListener("click", () => set(!mega.classList.contains("open")));
    document.addEventListener("click", (e) => {
      if (!e.target.closest("#more,#mega")) set(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key == "Escape" && mega.classList.contains("open")) {
        set(false);
        more.focus();
      }
    });
  }
  // Scope rings: pointing at a ring or its row dims the other two; a click keeps the choice.
  for (const box of document.querySelectorAll(".scopebox")) {
    const parts = [...box.querySelectorAll("[data-s]")];
    let lock = 0;
    const show = (n) => {
      for (const p of parts) {
        p.classList.toggle("dim", !!n && p.dataset.s != n);
        if (p.tagName == "BUTTON") p.setAttribute("aria-pressed", p.dataset.s == n);
      }
    };
    for (const p of parts) {
      p.addEventListener("mouseenter", () => lock || show(p.dataset.s));
      p.addEventListener("mouseleave", () => lock || show(0));
      p.addEventListener("click", () => {
        lock = lock == p.dataset.s ? 0 : p.dataset.s;
        show(lock);
      });
    }
  }
  // Corporate tax filing date: nine months after the tax period ends.
  const s = document.getElementById("fye");
  if (s) {
    const M = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    const show = () => {
      const m = +s.value,
        e = new Date(2026, m + 1, 0),
        d = new Date(2026, m + 10, 0);
      document.getElementById("due").textContent = d.getDate() + " " + M[d.getMonth()] + " " + d.getFullYear();
      document.getElementById("per").textContent =
        "For a tax period that ends on " + e.getDate() + " " + M[m] + " 2026.";
    };
    s.addEventListener("change", show);
    show();
  }
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
}
