/**
 * Tasty Delight LLC — App
 * Renders all sections from SITE_CONFIG (config.js)
 */

;(function () {
  "use strict"

  const C = SITE_CONFIG

  // ─── SVG Icons (inline, no dependencies) ─────────────────
  const ICONS = {
    search: `<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
    handshake: `<svg viewBox="0 0 24 24"><path d="M20.42 4.58a5.4 5.4 0 0 0-7.65 0l-.77.78-.77-.78a5.4 5.4 0 0 0-7.65 0C1.46 6.7 1.33 10.28 4 13l8 8 8-8c2.67-2.72 2.54-6.3.42-8.42z"/></svg>`,
    rocket: `<svg viewBox="0 0 24 24"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>`,
    chart: `<svg viewBox="0 0 24 24"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
    mail: `<svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="22,4 12,13 2,4"/></svg>`,
    phone: `<svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    pin: `<svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 1 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`,
    twitter: `<svg viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
    facebook: `<svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`,
    arrow: `<svg viewBox="0 0 24 24" width="16" height="16" style="stroke:#fff;fill:none;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
  }

  // ─── Helpers ──────────────────────────────────────────────
  const $ = (sel) => document.querySelector(sel)
  const html = (el, markup) => {
    el.innerHTML = markup
  }

  // ─── Navbar ───────────────────────────────────────────────
  function renderNav() {
    const logo = $("#nav-logo")
    const parts = C.company.name.split(" ")
    logo.innerHTML = `${parts[0]} <span>${parts.slice(1).join(" ")}</span>`

    const ul = $("#nav-links")
    const items = C.nav
      .map((n) => `<li><a href="${n.href}">${n.label}</a></li>`)
      .join("")
    ul.innerHTML =
      items +
      `<li><a href="#contact" class="nav-cta">Let's Talk</a></li>`

    // Mobile toggle
    const toggle = $("#nav-toggle")
    toggle.addEventListener("click", () => {
      toggle.classList.toggle("open")
      ul.classList.toggle("open")
    })

    // Close mobile menu on link click
    ul.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        toggle.classList.remove("open")
        ul.classList.remove("open")
      })
    )

    // Scroll effect
    const navbar = $("#navbar")
    const onScroll = () => {
      navbar.classList.toggle("scrolled", window.scrollY > 60)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()

    // Active link highlight
    const sections = document.querySelectorAll("section[id]")
    const links = ul.querySelectorAll("a")
    window.addEventListener(
      "scroll",
      () => {
        let current = ""
        sections.forEach((s) => {
          if (window.scrollY >= s.offsetTop - 200) current = s.id
        })
        links.forEach((l) => {
          l.classList.toggle(
            "active",
            l.getAttribute("href") === `#${current}`
          )
        })
      },
      { passive: true }
    )
  }

  // ─── Hero ─────────────────────────────────────────────────
  function renderHero() {
    const h = C.hero
    const headlineParts = h.headline.split("\n")
    const headlineHTML = headlineParts
      .map((line, i) => (i === headlineParts.length - 1 ? `<em>${line}</em>` : line))
      .join("<br>")

    html(
      $("#hero-content"),
      `
      <div class="hero-badge"><span class="dot"></span> Now Building in Northern Virginia</div>
      <h1>${headlineHTML}</h1>
      <p class="hero-sub">${h.subheadline}</p>
      <div class="hero-buttons">
        <a href="${h.cta.href}" class="btn btn-primary">${h.cta.label} ${ICONS.arrow}</a>
        <a href="${h.ctaSecondary.href}" class="btn btn-outline btn-outline--white">${h.ctaSecondary.label}</a>
      </div>
    `
    )
  }

  // ─── About ────────────────────────────────────────────────
  function renderAbout() {
    const a = C.about
    html(
      $("#about-text"),
      `
      <span class="section-tag">Who We Are</span>
      <h2 class="section-heading">${a.heading}</h2>
      ${a.paragraphs.map((p) => `<p>${p}</p>`).join("")}
    `
    )

    html(
      $("#about-stats"),
      a.stats
        .map(
          (s) => `
        <div class="stat-card">
          <div class="stat-value">${s.value}</div>
          <div class="stat-label">${s.label}</div>
        </div>
      `
        )
        .join("")
    )
  }

  // ─── What We Do ───────────────────────────────────────────
  function renderWhatWeDo() {
    const w = C.whatwedo
    html(
      $("#whatwedo-header"),
      `
      <span class="section-tag">Our Approach</span>
      <h2 class="section-heading">${w.heading}</h2>
      <p class="section-subtitle">${w.subtitle}</p>
    `
    )

    html(
      $("#whatwedo-cards"),
      w.cards
        .map(
          (c) => `
        <div class="wwd-card">
          <div class="wwd-icon">${ICONS[c.icon] || ""}</div>
          <h3>${c.title}</h3>
          <p>${c.text}</p>
        </div>
      `
        )
        .join("")
    )
  }

  // ─── Donatos ──────────────────────────────────────────────
  function renderDonatos() {
    const d = C.donatos
    html(
      $("#donatos-info"),
      `
      <span class="section-tag">Flagship Brand</span>
      <h2 class="section-heading">${d.heading}</h2>
      <p class="section-subtitle">${d.subtitle}</p>
      <p class="donatos-desc">${d.description}</p>
      <ul class="donatos-features">
        ${d.features.map((f) => `<li>${f}</li>`).join("")}
      </ul>
      <a href="${d.cta.href}" target="_blank" rel="noopener" class="btn btn-primary">${d.cta.label} ${ICONS.arrow}</a>
    `
    )

    html(
      $("#donatos-visual"),
      `
      <div class="donatos-card">
        <div class="donatos-card-logo">Donatos</div>
        <p>Famous for Edge-to-Edge&reg; pizza since 1963</p>
        <div class="donatos-card-stats">
          <div><div class="d-stat-val">170+</div><div class="d-stat-lbl">Locations</div></div>
          <div><div class="d-stat-val">60+</div><div class="d-stat-lbl">Years</div></div>
          <div><div class="d-stat-val">#1</div><div class="d-stat-lbl">In NoVA</div></div>
        </div>
      </div>
    `
    )
  }

  // ─── Growth ───────────────────────────────────────────────
  function renderGrowth() {
    const g = C.growth
    html(
      $("#growth-header"),
      `
      <span class="section-tag">Our Vision</span>
      <h2 class="section-heading">${g.heading}</h2>
      <p class="section-subtitle">${g.subtitle}</p>
    `
    )

    html(
      $("#timeline"),
      g.milestones
        .map(
          (m) => `
        <div class="timeline-item">
          <div class="timeline-dot"></div>
          <div class="timeline-year">${m.year}</div>
          <div class="timeline-title">${m.title}</div>
          <div class="timeline-text">${m.text}</div>
        </div>
      `
        )
        .join("")
    )
  }

  // ─── Team ─────────────────────────────────────────────────
  function renderTeam() {
    const t = C.team
    html(
      $("#team-header"),
      `
      <span class="section-tag">Leadership</span>
      <h2 class="section-heading">${t.heading}</h2>
      <p class="section-subtitle">${t.subtitle}</p>
    `
    )

    html(
      $("#team-grid"),
      t.members
        .map((m) => {
          const initials = m.role
            .split(" ")
            .map((w) => w[0])
            .join("")
            .slice(0, 2)
          return `
          <div class="team-card">
            <div class="team-avatar">${initials}</div>
            <div class="team-name">${m.name}</div>
            <div class="team-role">${m.role}</div>
            <div class="team-bio">${m.bio}</div>
          </div>
        `
        })
        .join("")
    )
  }

  // ─── Contact ──────────────────────────────────────────────
  function renderContact() {
    const c = C.contact
    const addr = c.address
    const s = C.social

    html(
      $("#contact-header"),
      `
      <span class="section-tag">Get in Touch</span>
      <h2 class="section-heading">Let's Build Something Delicious</h2>
      <p class="section-subtitle">Whether you're an investor, a potential partner, or just curious — we'd love to hear from you.</p>
    `
    )

    const socialIcons = Object.entries(s)
      .map(
        ([key, url]) => `
        <a href="${url}" target="_blank" rel="noopener" class="social-link" aria-label="${key}">
          ${ICONS[key] || ""}
        </a>
      `
      )
      .join("")

    html(
      $("#contact-info"),
      `
      <h3>Contact Information</h3>
      <div class="contact-detail">
        <div class="contact-detail-icon">${ICONS.mail}</div>
        <div class="contact-detail-text"><a href="mailto:${c.email}">${c.email}</a></div>
      </div>
      <div class="contact-detail">
        <div class="contact-detail-icon">${ICONS.phone}</div>
        <div class="contact-detail-text"><a href="tel:${c.phone}">${c.phone}</a></div>
      </div>
      <div class="contact-detail">
        <div class="contact-detail-icon">${ICONS.pin}</div>
        <div class="contact-detail-text">${addr.street}<br>${addr.city}, ${addr.state} ${addr.zip}</div>
      </div>
      <div class="contact-social">${socialIcons}</div>
    `
    )

    html(
      $("#contact-form"),
      `
      <div class="form-row">
        <div class="form-group">
          <label for="fname">First Name</label>
          <input type="text" id="fname" name="fname" placeholder="John" required />
        </div>
        <div class="form-group">
          <label for="lname">Last Name</label>
          <input type="text" id="lname" name="lname" placeholder="Doe" required />
        </div>
      </div>
      <div class="form-group">
        <label for="email">Email</label>
        <input type="email" id="email" name="email" placeholder="john@example.com" required />
      </div>
      <div class="form-group">
        <label for="subject">Subject</label>
        <input type="text" id="subject" name="subject" placeholder="Investment inquiry, partnership, press..." />
      </div>
      <div class="form-group">
        <label for="message">Message</label>
        <textarea id="message" name="message" placeholder="Tell us what's on your mind..." required></textarea>
      </div>
      <button type="submit" class="btn btn-primary" style="width:100%;justify-content:center;">Send Message ${ICONS.arrow}</button>
    `
    )

    // Form submit handler
    $("#contact-form").addEventListener("submit", (e) => {
      e.preventDefault()
      if (c.formEndpoint === "#") {
        alert("Thank you! Your message has been received. We'll be in touch soon.")
        e.target.reset()
      } else {
        // Replace with actual form submission logic
        e.target.submit()
      }
    })
  }

  // ─── Footer ───────────────────────────────────────────────
  function renderFooter() {
    const f = C.footer
    const parts = C.company.name.split(" ")
    html(
      $("#footer-inner"),
      `
      <div class="footer-logo">${parts[0]} <span>${parts.slice(1).join(" ")}</span></div>
      <ul class="footer-legal">
        ${f.legal.map((l) => `<li><a href="${l.href}">${l.label}</a></li>`).join("")}
      </ul>
      <div class="footer-copy">${f.copyright}</div>
    `
    )
  }

  // ─── Scroll Reveal ────────────────────────────────────────
  function initReveal() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible")
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    )
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el))
  }

  // ─── Smooth scroll for anchor links ───────────────────────
  function initSmoothScroll() {
    document.addEventListener("click", (e) => {
      const link = e.target.closest('a[href^="#"]')
      if (!link) return
      const target = document.querySelector(link.getAttribute("href"))
      if (!target) return
      e.preventDefault()
      target.scrollIntoView({ behavior: "smooth", block: "start" })
    })
  }

  // ─── Init ─────────────────────────────────────────────────
  function init() {
    renderNav()
    renderHero()
    renderAbout()
    renderWhatWeDo()
    renderDonatos()
    renderGrowth()
    renderTeam()
    renderContact()
    renderFooter()
    initReveal()
    initSmoothScroll()
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init)
  } else {
    init()
  }
})()
