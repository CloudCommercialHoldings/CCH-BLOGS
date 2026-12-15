---
layout: page
title: Career Advancement Training
icon: fas fa-graduation-cap
order: 7
courses:
  - id: 0
    title: "AWS Cloud Practitioner"
    subtitle: "AWS Certified Cloud Practitioner Course"
    image: "/assets/img/favicons/aws.png"
    price: "$199"
    duration: "4 Weeks (Self-Paced / Live Cohort)"
    gumroad_url: "https://cloudcommercialholdings.gumroad.com/l/aws-cloud-practitioner"
    short_desc: "Build foundational cloud skills with Amazon Web Services."
    learn: "This program provides a comprehensive introduction to cloud computing concepts, core Amazon Web Services (AWS) infrastructure, security models, database systems, and pricing strategies. You will master AWS billing practices, identity management, and the architectural principles that govern secure, resilient cloud setups."
    outcomes: "By completing this course, you will be prepared to pass the official AWS Certified Cloud Practitioner exam, navigate the AWS Management Console with confidence, design basic secure cloud infrastructures, and understand cloud economics and shared responsibility frameworks."
  - id: 1
    title: "Microsoft Azure Course"
    subtitle: "Microsoft Certified: Azure Fundamentals (AZ-900), (AZ-204), (AZ-104)"
    image: "/assets/img/favicons/azure.png"
    price: "$299"
    duration: "4 Weeks (Self-Paced / Live Cohort)"
    gumroad_url: "https://cloudcommercialholdings.gumroad.com/l/azure-fundamentals"
    short_desc: "Learn Microsoft's cloud platform, networking, identity, and core services."
    learn: "Explore the core components of Microsoft Azure, including virtual networks, virtual machines, cloud storage services, and active directory identity frameworks. This course emphasizes configuring network security groups (NSGs), understanding role-based access controls (RBAC), and monitoring subscription security baselines."
    outcomes: "You will achieve readiness for the AZ-900 exam and learn to audit Azure assets, configure secure network parameters, manage identities using Microsoft Entra ID (formerly Azure Active Directory), and optimize Azure services for compliance and billing efficiency."
  - id: 2
    title: "Cloud, Security, & Artifical Intelligence, CompTIA CASP+"
    subtitle: "CompTIA Advanced Security Practitioner (CAS-004), Security+ (701) PenTest+ and more!"
    image: "/assets/img/favicons/casp.png"
    price: "$699"
    duration: "8 Weeks (Live Instruction & Lab Sandbox)"
    gumroad_url: "https://cloudcommercialholdings.gumroad.com/l/comptia-casp-plus"
    short_desc: "Advanced enterprise cybersecurity, architecture, governance, and operations."
    learn: "Master advanced security engineering, research, development, and risk management techniques for complex enterprise networks. This elite program covers threat modeling, cryptographic protocols, secure integration of SaaS/PaaS/IaaS nodes, secure software development lifecycles, and incident response automation."
    outcomes: "You will gain the skills required to design, secure, and run advanced enterprise network infrastructures, formulate security governance policies, perform threat hunting using SIEM tools, and successfully pass the high-stakes CompTIA CASP+ certification exam."
  - id: 3
    title: "ATS Resume Tailoring & Interview Mastery"
    subtitle: "ATS Optimization + 5 Dedicated 1-on-1 Interview Coaching Sessions"
    image: "/assets/img/favicons/resume.jpg"
    price: "$389"
    duration: "2 Weeks (5 Live 1-on-1 Coaching Sessions)"
    gumroad_url: "https://cloudcommercialholdings.gumroad.com/l/resume-interview-prep"
    short_desc: "Tailor an ATS-beating resume that leverages your experience and master interviews with 5 live coaching sessions."
    learn: "Transform your career profile with an ATS (Applicant Tracking System) optimized resume designed to bypass automated scanner filters and get noticed by hiring managers. Learn strategic keyword integration, high-impact quantifiable bullet formulation, and career positioning tailored to enterprise cloud, cybersecurity, and tech roles."
    outcomes: "Includes a completely rewritten ATS-beating resume, LinkedIn profile optimization, and 5 dedicated 1-on-1 live interview preparation sessions covering technical deep dives, behavioral STAR methodology, mock interviews, and salary offer negotiation."
---

<!-- Gumroad overlay checkout script -->
<script src="https://gumroad.com/js/gumroad.js"></script>

<div class="cloud-content-page training-page">
  <header class="cloud-content-hero">
    <p class="cloud-content-eyebrow">Career Advancement</p>
    <h1>Cloud, security, and AI training.</h1>
    <p>Build practical skills across AWS, Azure, Google Cloud, cybersecurity, and career development with focused programs designed for real enterprise work.</p>
  </header>

<div class="row g-4 my-4 max-w-1100">
  {% for course in page.courses %}
  <div class="col-12 col-md-6 col-xl-3">
    <div class="course-card rounded-4 border-0 overflow-hidden h-100 bg-glass text-start" data-id="{{ course.id }}">
      <div class="image-wrapper position-relative" style="height:220px; background-size:cover; background-position:center; background-image: url('{{ site.baseurl }}{{ course.image }}');">
        <span class="price-badge badge bg-primary position-absolute top-0 end-0 m-3 px-3 py-2 fs-6 rounded-pill shadow-sm">{{ course.price }}</span>
      </div>
      <div class="p-4 d-flex flex-column justify-content-between" style="min-height: 180px;">
        <div>
          <h2 class="h5 fw-bold mb-2">{{ course.title }}</h2>
          <p class="text-muted small mb-0">{{ course.short_desc }}</p>
        </div>
        <div class="pt-3">
          <button class="btn btn-outline-primary btn-sm rounded-pill px-3 py-1 fw-semibold w-100">View Details</button>
        </div>
      </div>
    </div>
  </div>
  {% endfor %}
</div>

<!-- Custom Glassmorphism Modal for Course Details -->
<div id="courseModal" class="course-modal-backdrop hidden">
  <div class="course-modal-content rounded-3 p-4 p-md-5">
    <button class="course-modal-close" id="modalCloseBtn" aria-label="Close course details">&times;</button>
    <div id="modalBody"></div>
  </div>
</div>
</div>

<style>
  .bg-glass {
    background: linear-gradient(145deg, rgba(15, 37, 70, 0.9), rgba(5, 17, 38, 0.88));
    color: #f8fafc;
    border: 1px solid rgba(125, 211, 252, 0.2) !important;
    box-shadow: 0 18px 42px rgba(0, 0, 0, 0.28), inset 0 1px rgba(255, 255, 255, 0.07);
    transition: transform 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.35s ease;
    cursor: pointer;
  }

  .course-card h2,
  .course-card p {
    color: #f8fafc;
  }

  .course-card .text-muted {
    color: #bdcbe0 !important;
  }
  
  .bg-glass:hover {
    transform: translateY(-8px);
    box-shadow: 0 22px 48px rgba(0, 0, 0, 0.34), 0 0 28px rgba(56, 189, 248, 0.14);
    border-color: rgba(56, 189, 248, 0.62) !important;
  }
  
  .max-w-1100 {
    max-width: 1180px;
    margin: 0 auto;
  }

  .training-page .course-card {
    position: relative;
  }

  .training-page .course-card::before {
    content: "";
    position: absolute;
    z-index: 2;
    inset: 0 0 auto;
    height: 2px;
    background: linear-gradient(90deg, transparent, #38bdf8, #8b5cf6, transparent);
  }

  .training-page .image-wrapper {
    background-color: #071426;
    background-size: cover !important;
  }

  .training-page .btn-outline-primary {
    border-color: rgba(125, 211, 252, 0.55);
    color: #bae6fd;
  }

  .training-page .btn-outline-primary:hover,
  .training-page .btn-outline-primary:focus-visible {
    border-color: #38bdf8;
    background: #38bdf8;
    color: #020617;
  }
  
  body.course-modal-open {
    overflow: hidden;
  }

  .course-modal-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(2, 6, 23, 0.82);
    backdrop-filter: blur(8px);
    z-index: 4000;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1.5rem;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.3s ease;
  }
  
  .course-modal-backdrop:not(.hidden) {
    opacity: 1;
    pointer-events: auto;
  }
  
  .course-modal-content {
    background: rgba(30, 41, 59, 0.95);
    border: 1px solid rgba(0, 120, 215, 0.3);
    box-shadow: 0 10px 40px rgba(0, 120, 215, 0.25);
    max-width: 650px;
    width: 100%;
    max-height: min(85vh, calc(100dvh - 3rem));
    overflow-y: auto;
    overscroll-behavior: contain;
    position: relative;
    transform: translateY(20px) scale(0.95);
    transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    color: #f8fafc;
  }
  
  .course-modal-backdrop:not(.hidden) .course-modal-content {
    transform: translateY(0) scale(1);
  }
  
  .course-modal-close {
    position: sticky;
    top: 0;
    z-index: 2;
    float: right;
    margin: -0.25rem -0.25rem 0 1rem;
    background: #1e293b;
    border: none;
    border-radius: 999px;
    color: #e2e8f0;
    font-size: 2rem;
    cursor: pointer;
    line-height: 1;
    transition: color 0.2s;
  }
  
  .course-modal-close:hover {
    color: #f8fafc;
  }
  
  .text-sky {
    color: rgb(125, 211, 252) !important;
  }
  
  .text-light-slate {
    color: rgb(203, 213, 225);
  }

  .btn-enroll {
    background: linear-gradient(135deg, #FF90E8 0%, #FF5E5E 100%);
    color: #1a1a2e;
    border: none;
    font-weight: 700;
    letter-spacing: 0.3px;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    box-shadow: 0 4px 15px rgba(255, 94, 94, 0.35);
  }

  .btn-enroll:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(255, 94, 94, 0.5);
    color: #1a1a2e;
  }

  .btn-enroll:active {
    transform: translateY(0);
  }
</style>

<script>
  (function () {
    const cards = document.querySelectorAll(".course-card");
    const modal = document.getElementById("courseModal");
    const modalBody = document.getElementById("modalBody");
    const closeBtn = document.getElementById("modalCloseBtn");
    
    if (!modal || !modalBody || !closeBtn) return;
    document.body.appendChild(modal);

    // Load serialized course JSON data
    const coursesData = {{ page.courses | jsonify }};

    cards.forEach(card => {
      card.addEventListener("click", () => {
        const id = parseInt(card.getAttribute("data-id"), 10);
        const course = coursesData.find(c => c.id === id);
        if (course) {
          openCourseDetails(course);
        }
      });
    });

    function openCourseDetails(course) {
      modalBody.innerHTML = `
        <div class="mb-4 text-start">
          <span class="badge bg-primary px-3 py-1.5 fs-6 rounded-pill mb-2 shadow-sm">${course.price}</span>
          <h2 class="h4 fw-bold text-white mb-1">${course.title}</h2>
          <p class="text-sky mb-0 small fw-semibold">${course.subtitle}</p>
        </div>

        <div class="text-start">
          <div class="mb-4">
            <h3 class="h6 fw-bold text-sky mb-2"><i class="fas fa-graduation-cap me-2"></i>What You'll Learn</h3>
            <p class="text-light-slate small lh-lg mb-0">${course.learn}</p>
          </div>
          
          <div class="mb-4">
            <h3 class="h6 fw-bold text-success mb-2"><i class="fas fa-check-circle me-2"></i>Expected Outcomes</h3>
            <p class="text-light-slate small lh-lg mb-0">${course.outcomes}</p>
          </div>
          
          <div class="pt-2 d-flex align-items-center justify-content-between bg-dark p-3 rounded-3 border border-secondary border-opacity-25">
            <div>
              <span class="text-muted small d-block">Duration</span>
              <span class="text-white fw-semibold small"><i class="far fa-clock me-1 text-sky"></i>${course.duration}</span>
            </div>
            <div>
              <span class="text-muted small d-block">Price</span>
              <span class="text-sky fw-bold fs-5">${course.price}</span>
            </div>
          </div>

        <!-- Maintenance Alert Container -->
        <div id="maintenanceNotice" class="alert alert-warning border border-warning border-opacity-50 fade show mt-3 rounded-3 text-start shadow-sm d-none" role="alert">
          <div class="d-flex align-items-center mb-1 fw-bold text-warning">
            <i class="fas fa-tools me-2"></i>Checkout System Under Maintenance
          </div>
          <p class="small mb-2.5 text-light-slate">
            Online self-service checkout for <strong>${course.title}</strong> is currently being updated. If you have questions or would like to reserve your spot directly, please send us an email.
          </p>
          <a href="mailto:jeffkessie450@gmail.com?subject=Course Enrollment Inquiry: ${encodeURIComponent(course.title)}" class="btn btn-sm btn-warning text-dark fw-semibold rounded-pill px-3 shadow-sm">
            <i class="fas fa-paper-plane me-1.5"></i>Contact jeffkessie450@gmail.com
          </a>
        </div>

        <div class="d-flex align-items-center justify-content-between gap-2 mt-4 pt-3 border-top border-secondary border-opacity-25">
          <button class="btn btn-outline-secondary btn-sm px-4 rounded-2" id="modalCloseActionBtn">← Back</button>
          <button
            id="enrollBtn"
            class="btn btn-enroll btn-lg px-4 rounded-pill"
          >
            <i class="fas fa-shopping-cart me-2"></i>Enroll Now — ${course.price}
          </button>
        </div>
        </div>
      `;

      modal.classList.remove("hidden");
      document.body.classList.add("course-modal-open");
      modal.querySelector(".course-modal-content").scrollTop = 0;
      document.getElementById("modalCloseActionBtn").addEventListener("click", closeCourseDetails);

      const enrollBtn = document.getElementById("enrollBtn");
      const maintenanceNotice = document.getElementById("maintenanceNotice");
      if (enrollBtn && maintenanceNotice) {
        enrollBtn.addEventListener("click", function (e) {
          e.preventDefault();
          maintenanceNotice.classList.remove("d-none");
          maintenanceNotice.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      }
    }

    function closeCourseDetails() {
      modal.classList.add("hidden");
      document.body.classList.remove("course-modal-open");
    }

    // Modal close events
    closeBtn.addEventListener("click", closeCourseDetails);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        closeCourseDetails();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.classList.contains("hidden")) {
        closeCourseDetails();
      }
    });
  })();
</script>
