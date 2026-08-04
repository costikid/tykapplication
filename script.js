/* ============================================================
   Talks data
   ============================================================ */
const talks = {
  "talk-1": {
    title: "Solving Small Business Owners' Problems with Apps Script and/or Cloud Run",
    subtitle: "Two implementations. Same business problem. Which one should you choose?",
    event: "Google I/O Extended London",
    date: "13 Jun 2026",
    description: `
      <h4 class="modal__description-title">What the talk is about</h4>
      <p>The presentation compares two implementations of the same real-world small-business tool: a <strong>mileage calculator</strong> that automatically looks up driving distances via Google Maps and submits expense claims to FreeAgent accounting software.</p>
      <table class="modal__table">
        <thead>
          <tr>
            <th>Implementation</th>
            <th>Technology</th>
            <th>Best For</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Apps Script</strong></td>
            <td>Google Apps Script inside a spreadsheet</td>
            <td>Solo operators who already live in Google Sheets</td>
          </tr>
          <tr>
            <td><strong>Cloud Run</strong></td>
            <td>PHP container on Google Cloud Run</td>
            <td>Growing teams that need scale, audit trails, and a proper backend</td>
          </tr>
        </tbody>
      </table>
      <p>The talk walks through:</p>
      <ul class="modal__list">
        <li>The business problem: HMRC tax-deductible mileage claims</li>
        <li>A live look at the Google Sheet that drives the Apps Script version</li>
        <li>Code walkthroughs of both implementations</li>
        <li>Less obvious production gotchas (timezone drift, column fragility, partial failures)</li>
        <li>When to choose which &mdash; and why pragmatism beats fashion</li>
      </ul>
    `,
    cover: "images/google developer talk.jpeg",
    eventUrl: "https://costikid.github.io/gdglondonpresentation/"
  },
  "talk-2": {
    title: "Decoupling the web",
    subtitle: "The headless WordPress approach.",
    event: "WordPress London Meetup",
    date: "28 Aug 2025",
    description: `
      <h4 class="modal__description-title">What the talk is about</h4>
      <p>Welcome to <strong>Headless WordPress</strong> &mdash; the magical land where you can keep all the good bits of WordPress (the admin, the plugins, the client&rsquo;s obsession with it) and ditch the theme system, template hierarchy, and every <code>get_the_thing()</code> function that&rsquo;s ever haunted a JavaScript developer&rsquo;s dreams.</p>
      <p>We&rsquo;ll dive into how to decouple WordPress from the front end entirely, freeing you to build slick, modern interfaces using JavaScript frameworks. We&rsquo;ll cover what headless actually means, when it makes sense, and how to get started.</p>
    `,
    cover: "images/Wordpress talk.png",
    eventUrl: "https://www.wpldn.uk/talk/decoupling-the-web-the-headless-wordpress-approach/"
  },
  "talk-3": {
    title: "Add high-end motion",
    subtitle: "Without killing your Lighthouse score.",
    event: "JavaScript Monthly London",
    date: "12 Aug 2026",
    description: `
      <h4 class="modal__description-title">What the talk is about</h4>
      <p>We often add animations to &ldquo;delight&rdquo; users, but at what cost to our Lighthouse scores? As a solo developer, I need UIs that look high-end without the maintenance overhead of heavy libraries.</p>
      <p>In this talk, I&rsquo;ll break down my <strong>Animation Decision Matrix</strong>, a three-tier strategy for choosing the right tool for the job. We&rsquo;ll explore Vue&rsquo;s <code>&lt;Transition&gt;</code>, how the Web Animations API keeps the main thread free, and exactly when it&rsquo;s worth using the 30kb involved in GSAP. Expect a pragmatic look at the browser rendering pipeline.</p>
    `,
    cover: "images/js monthly talk.avif",
    eventUrl: "https://guild.host/presentations/add-highend-motion-without-74bhp4"
  }
};

/* ============================================================
   Modal logic
   ============================================================ */
const modal = document.getElementById("talk-modal");
const modalCover = document.getElementById("modal-cover");
const modalDate = document.getElementById("modal-date");
const modalEvent = document.getElementById("modal-event");
const modalTitle = document.getElementById("modal-title");
const modalSubtitle = document.getElementById("modal-subtitle");
const modalDescription = document.getElementById("modal-description");
const modalLink = document.getElementById("modal-link");

let lastFocused = null;

function openModal(talkId) {
  const talk = talks[talkId];
  if (!talk) return;

  lastFocused = document.activeElement;

  if (talk.cover) {
    modalCover.style.backgroundImage = `url("${talk.cover}")`;
    modalCover.classList.remove("modal__cover--placeholder");
  } else {
    modalCover.style.backgroundImage = "";
    modalCover.classList.add("modal__cover--placeholder");
  }

  modalTitle.textContent = talk.title;
  modalSubtitle.textContent = talk.subtitle;
  modalDescription.innerHTML = talk.description;
  modalDate.textContent = talk.date;
  modalEvent.textContent = talk.event;

  if (talk.eventUrl) {
    modalLink.href = talk.eventUrl;
    modalLink.classList.remove("button--disabled");
    modalLink.removeAttribute("aria-disabled");
    modalLink.removeAttribute("tabindex");
    modalLink.textContent = "Go to the talk";
  } else {
    modalLink.href = "#";
    modalLink.classList.add("button--disabled");
    modalLink.setAttribute("aria-disabled", "true");
    modalLink.setAttribute("tabindex", "-1");
    modalLink.textContent = "Link coming soon";
  }

  modal.classList.remove("modal--hidden");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("body--modal-open");

  // Move focus into the dialog
  const focusTarget = talk.eventUrl ? modalLink : modal.querySelector("[data-modal-close]");
  if (focusTarget) focusTarget.focus();
}

function closeModal() {
  modal.classList.add("modal--hidden");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("body--modal-open");

  if (lastFocused && typeof lastFocused.focus === "function") {
    lastFocused.focus();
  }
}

// Open via talk cover buttons
document.querySelectorAll("[data-talk-id]").forEach((el) => {
  if (el.tagName === "BUTTON") {
    el.addEventListener("click", () => {
      if (el.disabled) return;
      openModal(el.getAttribute("data-talk-id"));
    });
  }
});

// Close via any [data-modal-close]
document.querySelectorAll("[data-modal-close]").forEach((el) => {
  el.addEventListener("click", closeModal);
});

// Escape to close
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.classList.contains("modal--hidden")) {
    closeModal();
  }
});

/* ============================================================
   Smooth scroll for in-page anchors
   ============================================================ */
document.querySelectorAll("[data-scroll]").forEach((el) => {
  el.addEventListener("click", (e) => {
    const href = el.getAttribute("href");
    if (!href || !href.startsWith("#")) return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
