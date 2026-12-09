"use client";

// All browser-only behaviour: the scroll-driven journey, the phone stacking cards, the phone menu and the reveal-on-scroll.
// Renders nothing; it attaches to the static markup the other components produce.
import { useEffect } from "react";

const CHAPTERS = 6;
// First part of the journey's scroll: chapter 1 holds still while its line draws itself.
const HOLD = 0.16;
// Share of the line drawn when each chapter is centred (measured from the path).
// If you change the line in Journey.jsx, measure again.
const DRAWN = [0.221, 0.345, 0.491, 0.661, 0.808, 1];
// Chapters 1, 3 and 5 have text on the left and their drawing on the right half.
const TEXT_LEFT = [true, false, true, false, true, false];

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function lerpList(list, c) {
  const i = Math.min(Math.floor(c), list.length - 2);
  const f = c - i;
  return list[i] + (list[i + 1] - list[i]) * f;
}

export default function ClientEffects() {
  useEffect(() => {
    const journey = document.querySelector(".journey");
    const track = document.querySelector(".track");
    if (!journey || !track) return;
    const lines = [...document.querySelectorAll("path.ld")];
    const drift = document.querySelector(".drift");
    const pops = [...document.querySelectorAll(".track .pop")];
    const texts = [...document.querySelectorAll('.track > div[id^="v"]')];
    const nums = [...document.querySelectorAll(".num")];
    const mtext = document.querySelector(".mtext");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phoneQuery = window.matchMedia("(max-width: 760px)");

    // Use each line's real length (pathLength="1" loses precision on very long paths).
    lines.forEach((l) => {
      l.removeAttribute("pathLength");
      l._len = l.getTotalLength();
      l.style.strokeDasharray = l._len + 1;
    });

    // Phone: copy each chapter's heading and text into a panel above the drawing.
    if (mtext) mtext.innerHTML = "";
    const mts = texts.map((t, k) => {
      const el = document.createElement("div");
      el.className = "mt";
      const n = document.createElement("p");
      n.className = "mt-n";
      n.textContent = `0${k + 1} — 06`;
      const h = document.createElement("h2");
      h.textContent = t.querySelector("h2")?.textContent ?? "";
      const p = document.createElement("p");
      p.textContent = t.querySelector("p")?.textContent ?? "";
      el.append(n, h, p);
      mtext?.appendChild(el);
      return el;
    });

    // Phone: the verticals are stacking cards; as the next card slides over, the one underneath shrinks back.
    const cards = [...document.querySelectorAll(".mcard")];
    function updateCards() {
      cards.forEach((card, k) => {
        const next = cards[k + 1];
        const top = parseFloat(getComputedStyle(card).top) || 0;
        // Start the card's line and drawing only once the whole card is on screen
        // (or, for a card taller than the screen, once it has reached its resting place).
        if (!card.classList.contains("in")) {
          const r = card.getBoundingClientRect();
          if ((r.top >= 0 && r.bottom <= window.innerHeight + 1) || r.top <= top + 2) card.classList.add("in");
        }
        let s = 1;
        if (next && !reduce) {
          const nt = next.getBoundingClientRect().top;
          s = 1 - 0.06 * clamp((window.innerHeight - nt) / (window.innerHeight - top - 14), 0, 1);
        }
        card.style.transform = s < 1 ? `scale(${s.toFixed(4)})` : "";
      });
    }

    function update() {
      const phone = phoneQuery.matches;
      if (phone) { updateCards(); return; }
      const rect = journey.getBoundingClientRect();
      const span = journey.offsetHeight - window.innerHeight;
      const p = clamp(-rect.top / span, 0, 1);
      const c = p < HOLD ? 0 : ((p - HOLD) / (1 - HOLD)) * (CHAPTERS - 1);
      const drawn = p < HOLD ? DRAWN[0] * (0.04 + (0.96 * p) / HOLD) : lerpList(DRAWN, c);
      const sw = track.offsetWidth / CHAPTERS;

      const x = phone
        ? lerpList(TEXT_LEFT.map((left, k) => k * sw + (left ? sw / 2 : 0)), c)
        : c * sw;
      track.style.transform = `translateX(${(-x).toFixed(1)}px)`;
      if (drift && !reduce) drift.style.transform = `translateX(${(14 - 28 * p).toFixed(1)}px)`;

      const off = reduce ? 0 : 1 - drawn;
      lines.forEach((l) => { l.style.strokeDashoffset = (off * (l._len + 1)).toFixed(1); });
      pops.forEach((g, k) => g.classList.toggle("in", c >= k - (phone ? 0.5 : 0.75)));
      texts.forEach((t, k) => {
        const on = c >= k - 0.6;
        t.querySelectorAll(".tx").forEach((el) => el.classList.toggle("in", on));
      });
      const active = Math.round(c);
      const inJourney = rect.top <= 1 && rect.bottom >= window.innerHeight - 1;
      mts.forEach((m, k) => m.classList.toggle("on", k === active));
      nums.forEach((n, k) => n.classList.toggle("on", k === active && inJourney));
    }

    // Page-number links jump to the right point of the journey.
    const numHandlers = nums.map((n, k) => {
      const h = (e) => {
        e.preventDefault();
        const span = journey.offsetHeight - window.innerHeight;
        window.scrollTo({
          top: journey.offsetTop + span * (HOLD + ((1 - HOLD) * k) / (CHAPTERS - 1)),
          behavior: reduce ? "auto" : "smooth",
        });
      };
      n.addEventListener("click", h);
      return h;
    });

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { ticking = false; update(); });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();

    // Phone menu.
    const html = document.documentElement;
    const menuBtn = document.querySelector(".menu-btn");
    const mnav = document.getElementById("mnav");
    const setMenu = (open) => {
      html.classList.toggle("menu-open", open);
      document.body.style.overflow = open ? "hidden" : "";
      if (menuBtn) {
        menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
        const label = menuBtn.querySelector(".mb-label");
        if (label) label.textContent = open ? "Close" : "Menu";
      }
    };
    const onMenuClick = () => setMenu(!html.classList.contains("menu-open"));
    const onNavClick = (e) => { if (e.target.closest("a")) setMenu(false); };
    const onKey = (e) => { if (e.key === "Escape") setMenu(false); };
    const onBreakpoint = () => setMenu(false);
    menuBtn?.addEventListener("click", onMenuClick);
    mnav?.addEventListener("click", onNavClick);
    document.addEventListener("keydown", onKey);
    phoneQuery.addEventListener("change", onBreakpoint);

    // Reveal sections and draw the rules / ending tree as they come into view.
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.2 });
    document.querySelectorAll(".rv, .draw-on-view").forEach((el) => io.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      nums.forEach((n, k) => n.removeEventListener("click", numHandlers[k]));
      menuBtn?.removeEventListener("click", onMenuClick);
      mnav?.removeEventListener("click", onNavClick);
      document.removeEventListener("keydown", onKey);
      phoneQuery.removeEventListener("change", onBreakpoint);
      io.disconnect();
      setMenu(false);
    };
  }, []);

  return null;
}
