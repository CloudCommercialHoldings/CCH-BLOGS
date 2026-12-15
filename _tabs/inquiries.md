---
layout: page
title: Inquiries
icon: fas fa-calendar-alt
order: 5
---

<script src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js"></script>

<div class="cloud-content-page inquiries-page">
  <header class="cloud-content-hero">
    <p class="cloud-content-eyebrow">Get in touch</p>
    <h1>Tell us what you need done.</h1>
    <p>Describe the work first. After that lands, you can book a discovery call.</p>
  </header>

  <section class="inquiry-panel" aria-labelledby="inquiry-form-title">
    <p class="cloud-content-eyebrow">Step 1</p>
    <h2 id="inquiry-form-title">Describe the request</h2>
    <p class="inquiry-lede">Name the problem, the system, and what a useful first meeting should cover.</p>

    <form
      id="inquiryForm"
      class="inquiry-form"
      action="https://formspree.io/f/YOUR_FORM_ID"
      method="POST"
    >
      <input type="hidden" name="_subject" value="CCH inquiry">
      <input type="text" name="_gotcha" class="inquiry-honeypot" tabindex="-1" autocomplete="off" aria-hidden="true">

      <div class="inquiry-grid">
        <label for="inquiry-name">
          Name
          <input id="inquiry-name" name="name" type="text" autocomplete="name" required>
        </label>
        <label for="inquiry-email">
          Email
          <input id="inquiry-email" name="email" type="email" autocomplete="email" required>
        </label>
      </div>

      <label for="inquiry-topic">
        Topic
        <select id="inquiry-topic" name="topic" required>
          <option value="Cloud Architecture Assessment" selected>Cloud Architecture Assessment</option>
          <option value="Cybersecurity NIST, FISMA, HIPAA, COBIT">Cybersecurity NIST, FISMA, HIPAA, COBIT</option>
          <option value="Course &amp; Coaching">Course &amp; Coaching</option>
          <option value="Business Electronic Discovery">Business Electronic Discovery</option>
        </select>
      </label>

      <label for="inquiry-message">
        What do you want done?
        <textarea id="inquiry-message" name="message" rows="7" required placeholder="What is broken, what you need built, and what a useful first meeting should decide."></textarea>
      </label>

      <p id="inquiryStatus" class="inquiry-status" role="status" hidden></p>
      <button id="inquirySubmit" type="submit" class="inquiry-submit">Send request</button>
    </form>
  </section>

  <section id="schedulingPanel" class="inquiry-panel scheduling-panel" hidden>
    <p class="cloud-content-eyebrow">Step 2</p>
    <h2>Schedule the meeting</h2>
    <p class="inquiry-lede">The request is in. Book a 30-minute discovery call if you still want the conversation.</p>

    <div class="qr-container position-relative my-4 p-4 rounded-4 mx-auto d-inline-block bg-dark-subtle border border-secondary border-opacity-25 shadow-lg">
      <div class="position-absolute top-0 start-50 translate-middle badge rounded-pill bg-success px-3 py-1 text-white shadow-sm small">
        <i class="fas fa-calendar-alt me-1 fa-sm"></i> Calendly Ready
      </div>
      <div class="scanner-corner corner-tl"></div>
      <div class="scanner-corner corner-tr"></div>
      <div class="scanner-corner corner-bl"></div>
      <div class="scanner-corner corner-br"></div>
      <div class="qr-image-wrapper p-3 bg-white rounded-3 shadow-inner d-inline-block">
        <img id="qrCodeImg" src="" alt="Scan Calendly QR Code" class="img-fluid rounded-2" width="220" height="220">
      </div>
      <div class="mt-3">
        <span class="text-sky font-monospace small" id="qrTopicLabel">
          <i class="fas fa-tag me-1"></i>Topic: Cloud Architecture Assessment
        </span>
      </div>
    </div>

    <div class="d-flex flex-column flex-sm-row justify-content-center align-items-center gap-3 mt-3">
      <a id="directCalendlyBtn" href="https://calendly.com/jeffkessie450/30min" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-lg rounded-pill px-4 fw-semibold shadow-sm w-100 w-sm-auto">
        <i class="fas fa-external-link-alt me-2"></i>Book Directly on Calendly
      </a>
      <button id="copyCalendlyBtn" type="button" class="btn btn-outline-primary btn-lg rounded-pill px-4 fw-semibold w-100 w-sm-auto">
        <i class="far fa-copy me-2"></i>Copy Scheduling Link
      </button>
    </div>

    <div id="statusAlert" class="alert alert-success d-none mt-4 rounded-3 text-start mb-0 fade show" role="alert">
      <i class="fas fa-check-circle me-2"></i><span id="statusMessage">Calendly link copied to clipboard!</span>
    </div>
  </section>
</div>

<style>
  .inquiries-page .inquiry-panel {
    max-width: 46rem;
    margin: 0 auto 2rem;
    padding: clamp(1.4rem, 4vw, 2.25rem);
    border: 1px solid rgb(125 211 252 / 22%);
    border-radius: 1.2rem;
    background: linear-gradient(145deg, rgb(15 37 70 / 90%), rgb(5 17 38 / 88%));
    box-shadow: 0 1.1rem 3rem rgb(0 0 0 / 25%);
  }

  .inquiries-page h2,
  .inquiries-page label,
  .inquiries-page .inquiry-lede {
    color: #f8fafc;
  }

  .inquiry-lede {
    margin: 0.35rem 0 1.4rem;
    color: #c7d5e8;
  }

  .inquiry-form {
    display: grid;
    gap: 1rem;
  }

  .inquiry-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
  }

  .inquiry-form label {
    display: grid;
    gap: 0.4rem;
    font-size: 0.86rem;
    font-weight: 800;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  .inquiry-form input,
  .inquiry-form select,
  .inquiry-form textarea {
    width: 100%;
    padding: 0.8rem 0.9rem;
    border: 1px solid rgb(125 211 252 / 28%);
    border-radius: 0.7rem;
    background: #071426;
    color: #f8fafc;
    font: inherit;
    letter-spacing: 0;
    text-transform: none;
    font-weight: 500;
  }

  .inquiry-form textarea {
    min-height: 10rem;
    resize: vertical;
  }

  .inquiry-form input:focus,
  .inquiry-form select:focus,
  .inquiry-form textarea:focus {
    outline: 2px solid #38bdf8;
    outline-offset: 1px;
  }

  .inquiry-honeypot {
    position: absolute;
    left: -9999px;
    width: 1px;
    height: 1px;
    overflow: hidden;
  }

  .inquiry-submit {
    justify-self: start;
    padding: 0.85rem 1.4rem;
    border: 0;
    border-radius: 999px;
    background: #38bdf8;
    color: #020617;
    font-weight: 800;
  }

  .inquiry-submit:disabled {
    opacity: 0.65;
  }

  .inquiry-status {
    margin: 0;
    color: #bae6fd;
  }

  .inquiry-status.is-error {
    color: #fecaca;
  }

  .scheduling-panel {
    text-align: center;
  }

  .qr-container {
    background: #f8fafc !important;
    max-width: 340px;
    width: 100%;
  }

  .qr-image-wrapper {
    transition: transform 0.3s ease;
  }

  .qr-container:hover .qr-image-wrapper {
    transform: scale(1.03);
  }

  .scanner-corner {
    position: absolute;
    width: 20px;
    height: 20px;
    border-color: #0078D4;
    border-style: solid;
  }
  .corner-tl { top: 10px; left: 10px; border-width: 3px 0 0 3px; border-top-left-radius: 6px; }
  .corner-tr { top: 10px; right: 10px; border-width: 3px 3px 0 0; border-top-right-radius: 6px; }
  .corner-bl { bottom: 10px; left: 10px; border-width: 0 0 3px 3px; border-bottom-left-radius: 6px; }
  .corner-br { bottom: 10px; right: 10px; border-width: 0 3px 3px 0; border-bottom-right-radius: 6px; }

  .text-sky {
    color: rgb(125, 211, 252);
  }

  @media (max-width: 767px) {
    .inquiry-grid {
      grid-template-columns: 1fr;
    }
  }
</style>

<script>
  (function () {
    const form = document.getElementById("inquiryForm");
    const status = document.getElementById("inquiryStatus");
    const submitBtn = document.getElementById("inquirySubmit");
    const schedulingPanel = document.getElementById("schedulingPanel");
    const topicSelect = document.getElementById("inquiry-topic");
    const baseCalendlyUrl = "https://calendly.com/jeffkessie450/30min";
    const qrImg = document.getElementById("qrCodeImg");
    const topicLabel = document.getElementById("qrTopicLabel");
    const directCalendlyBtn = document.getElementById("directCalendlyBtn");
    const copyCalendlyBtn = document.getElementById("copyCalendlyBtn");
    const statusAlert = document.getElementById("statusAlert");
    const statusMessage = document.getElementById("statusMessage");

    if (!form || !qrImg || !directCalendlyBtn) return;

    const topicSlugs = {
      "Cloud Architecture Assessment": "cloud-architecture",
      "Cybersecurity NIST, FISMA, HIPAA, COBIT": "cybersecurity-audit",
      "Course & Coaching": "resume-coaching",
      "Business Electronic Discovery": "discovery-call"
    };

    let activeCalendlyUrl = baseCalendlyUrl;

    function updateQRCode(topic) {
      const slug = topicSlugs[topic] || "discovery-call";
      activeCalendlyUrl = `${baseCalendlyUrl}?topic=${encodeURIComponent(slug)}`;
      qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&color=0f172a&data=${encodeURIComponent(activeCalendlyUrl)}`;
      topicLabel.innerHTML = `<i class="fas fa-tag me-1"></i>Topic: ${topic}`;
      directCalendlyBtn.href = activeCalendlyUrl;
    }

    function showStatus(message, isError) {
      status.hidden = false;
      status.textContent = message;
      status.classList.toggle("is-error", Boolean(isError));
    }

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (form.action.includes("YOUR_FORM_ID")) {
        showStatus("Replace YOUR_FORM_ID in this page with your Formspree form ID.", true);
        return;
      }

      submitBtn.disabled = true;
      showStatus("Sending the request...");

      try {
        const response = await fetch(form.action, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" }
        });

        if (!response.ok) {
          const data = await response.json().catch(() => ({}));
          const errorText = Array.isArray(data.errors)
            ? data.errors.map((item) => item.message).join(" ")
            : "The request did not send. Try again.";
          throw new Error(errorText);
        }

        updateQRCode(topicSelect.value);
        schedulingPanel.hidden = false;
        showStatus("Request sent. Book the meeting below if you still want the call.");
        schedulingPanel.scrollIntoView({ behavior: "smooth", block: "start" });
        if (typeof confetti === "function") {
          confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
        }
      } catch (error) {
        showStatus(error.message || "The request did not send. Try again.", true);
        submitBtn.disabled = false;
      }
    });

    copyCalendlyBtn.addEventListener("click", () => {
      navigator.clipboard.writeText(activeCalendlyUrl).then(() => {
        statusMessage.textContent = "Copied Calendly link to clipboard!";
        statusAlert.classList.remove("d-none");
        setTimeout(() => statusAlert.classList.add("d-none"), 4000);
      }).catch(() => {
        statusMessage.textContent = `Calendly URL: ${activeCalendlyUrl}`;
        statusAlert.classList.remove("d-none");
      });
    });

    directCalendlyBtn.addEventListener("click", () => {
      if (typeof confetti === "function") {
        confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
      }
    });
  })();
</script>
