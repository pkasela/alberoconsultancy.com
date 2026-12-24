// Albero site behaviour: dark mode, the menus, scope rings, dated lists, the filing-date checker, the brief form and the footer year.
{
  const h = document.documentElement,
    KEY = "albero:ecoMode",
    eco = document.getElementById("eco");
  const setEco = (on, save) => {
    h.classList.toggle("eco", on);
    if (eco) {
      eco.setAttribute("aria-pressed", on);
      eco.title = on ? "Dark mode is on" : "Dark mode is off";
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
  // "What we do" panel: opens on a click, closes on a click elsewhere or the Escape key.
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
  const now = new Date(),
    today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  // Dated items: once the day has gone by, the item is marked, so a deadline never reads as still to come.
  for (const li of document.querySelectorAll("[data-on]")) {
    const [y, m, d] = li.dataset.on.split("-");
    if (new Date(y, m - 1, d) < today) {
      li.classList.add("past");
      const tag = document.createElement("em");
      tag.textContent = li.dataset.done || "Passed";
      li.querySelector("b").append(" ", tag);
    }
  }
  // Corporate tax filing date: nine months after the tax period ends.
  const fm = document.getElementById("fym"),
    fy = document.getElementById("fyy");
  if (fm && fy) {
    const M = [...fm.options].map((o) => o.text),
      due = (y, m) => new Date(y, m + 10, 0),
      y0 = today.getFullYear();
    // offer last year, this year and next year; start on the latest December year end whose return is still to be filed
    fy.replaceChildren(...[y0 - 1, y0, y0 + 1].map((y) => new Option(y, y)));
    fy.value = due(y0 - 1, 11) >= today ? y0 - 1 : y0;
    const show = () => {
      const y = +fy.value,
        m = +fm.value,
        e = new Date(y, m + 1, 0),
        d = due(y, m);
      document.getElementById("due").textContent = d.getDate() + " " + M[d.getMonth()] + " " + d.getFullYear();
      document.getElementById("per").textContent =
        "For a tax period that ends on " +
        e.getDate() +
        " " +
        M[m] +
        " " +
        y +
        "." +
        (d < today ? " This date has passed." : "");
    };
    fm.addEventListener("change", show);
    fy.addEventListener("change", show);
    show();
  }
  // Brief form: it only writes the message. The visitor's own email or WhatsApp app sends it.
  const form = document.getElementById("bform");
  if (form) {
    const v = (id) => document.getElementById(id).value.trim(),
      about = document.getElementById("b-about"),
      tips = document.getElementById("b-tips");
    const hint = () => {
      const t = about.selectedOptions[0].dataset.tips;
      tips.hidden = !t;
      tips
        .querySelector("ul")
        .replaceChildren(
          ...(t ? t.split("|") : []).map((x) => Object.assign(document.createElement("li"), { textContent: x })),
        );
    };
    const pick = new URLSearchParams(location.search).get("about");
    if (pick && [...about.options].some((o) => o.value == pick)) about.value = pick;
    about.addEventListener("change", hint);
    hint();
    const text = () =>
      [
        v("b-name") && "Name: " + v("b-name"),
        v("b-co") && "Company: " + v("b-co"),
        about.value && "About: " + about.selectedOptions[0].text,
        v("b-msg") && "\n" + v("b-msg"),
      ]
        .filter(Boolean)
        .join("\n");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const subject =
        (about.value ? about.selectedOptions[0].text : "Project brief") + (v("b-co") ? ", " + v("b-co") : "");
      location.href =
        "mailto:" +
        form.dataset.mail +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(text());
    });
    document.getElementById("b-wa").addEventListener("click", () => {
      window.open(form.dataset.wa + "?text=" + encodeURIComponent(text() || "Hello Albero"), "_blank", "noopener");
    });
  }
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
}
