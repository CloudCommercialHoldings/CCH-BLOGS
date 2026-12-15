---
layout: page
title: About
icon: fas fa-info-circle
order: 4
---

<div class="cloud-content-page about-page">
  <header class="cloud-content-hero">
    <p class="cloud-content-eyebrow">About CCH</p>
    <h1>Technology built with clarity.</h1>
    <p>We are a collective of developers, architects, technical writers, and technology specialists based in Upper Marlboro, Maryland.</p>
  </header>

  <section class="about-intro">
    <p class="about-lede">We develop useful applications, publish authoritative technical guidance, and architect resilient systems across cloud, security, artificial intelligence, and modern web development.</p>
    <ul class="about-focus-list" aria-label="Areas of focus">
      <li><i class="fas fa-code" aria-hidden="true"></i><span>Web development</span></li>
      <li><i class="fas fa-brain" aria-hidden="true"></i><span>Machine learning</span></li>
      <li><i class="fas fa-robot" aria-hidden="true"></i><span>Artificial intelligence</span></li>
      <li><i class="fas fa-cloud" aria-hidden="true"></i><span>Cloud architecture</span></li>
    </ul>
  </section>

<!-- Metrics & Impact Counter (Stats Dashboard) -->
<div class="row g-3 my-5">
  <div class="col-6 col-md-3">
    <div class="stat-card p-3 rounded-3 text-center border bg-glass">
      <span class="stat-num d-block h2 fw-bold text-primary mb-1" data-target="100000">0</span>
      <span class="stat-label text-muted small">Lines of Code Written</span>
    </div>
  </div>
  <div class="col-6 col-md-3">
    <div class="stat-card p-3 rounded-3 text-center border bg-glass">
      <span class="stat-num d-block h2 fw-bold text-success mb-1" data-target="20">0</span>
      <span class="stat-label text-muted small">Professional Certifications</span>
    </div>
  </div>
  <div class="col-6 col-md-3">
    <div class="stat-card p-3 rounded-3 text-center border bg-glass">
      <span class="stat-num d-block h2 fw-bold text-warning mb-1" data-target="40">0</span>
      <span class="stat-label text-muted small">Cloud Architectures Designed</span>
    </div>
  </div>
  <div class="col-6 col-md-3">
    <div class="stat-card p-3 rounded-3 text-center border bg-glass">
      <span class="stat-num d-block h2 fw-bold text-info mb-1" data-target="5">0</span>
      <span class="stat-label text-muted small">Open Source Tools Contributed</span>
    </div>
  </div>
</div>

<!-- GitHub Live Activity Feed -->
<div class="github-feed-container my-5 text-start">
  <h3 class="h5 fw-bold text-white mb-3"><i class="fab fa-github me-2"></i>Live GitHub Activity</h3>
  <div id="githubReposList" class="row g-3">
    <div class="col-12 text-center py-4">
      <div class="spinner-border spinner-border-sm text-primary" role="status"></div>
      <span class="text-muted small ms-2">Fetching live repositories...</span>
    </div>
  </div>
</div>

<section class="about-connect">
  <p class="cloud-content-eyebrow">Connect</p>
  <h2>Follow the work.</h2>
  <a href="https://www.linkedin.com/in/jkessie/" class="about-connect-link"><i class="fab fa-linkedin" aria-hidden="true"></i> LinkedIn</a>
</section>
</div>

<style>
  .bg-glass {
    background: linear-gradient(145deg, rgba(15, 37, 70, 0.9), rgba(5, 17, 38, 0.88));
    border: 1px solid rgba(125, 211, 252, 0.2) !important;
    box-shadow: 0 18px 42px rgba(0, 0, 0, 0.28), inset 0 1px rgba(255, 255, 255, 0.07);
    transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
  }
  
  .bg-glass:hover {
    transform: translateY(-4px);
    box-shadow: 0 22px 48px rgba(0, 0, 0, 0.34), 0 0 28px rgba(56, 189, 248, 0.14);
    border-color: rgba(56, 189, 248, 0.62) !important;
  }

  .stat-card {
    transition: transform 0.25s ease;
  }

  .stat-num {
    font-size: 1.8rem;
    letter-spacing: -0.5px;
  }

  .text-sky {
    color: rgb(125, 211, 252);
  }

  .about-intro {
    display: grid;
    grid-template-columns: minmax(0, 1.2fr) minmax(18rem, 0.8fr);
    gap: clamp(2rem, 5vw, 5rem);
    align-items: start;
    margin-bottom: 3rem;
    padding: clamp(1.5rem, 4vw, 3rem);
    border: 1px solid rgba(125, 211, 252, 0.18);
    border-radius: 1.25rem;
    background: linear-gradient(145deg, rgba(15, 37, 70, 0.82), rgba(5, 17, 38, 0.78));
    box-shadow: 0 1.1rem 3rem rgba(0, 0, 0, 0.25);
  }

  .about-lede {
    margin: 0;
    color: #e2e8f0;
    font-size: clamp(1.15rem, 2vw, 1.45rem);
    line-height: 1.7;
  }

  .about-focus-list {
    display: grid;
    gap: 0.75rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .about-focus-list li {
    display: flex;
    gap: 0.8rem;
    align-items: center;
    color: #c7d5e8;
  }

  .about-focus-list i {
    display: grid;
    place-items: center;
    width: 2.25rem;
    height: 2.25rem;
    border: 1px solid rgba(56, 189, 248, 0.28);
    border-radius: 0.65rem;
    background: rgba(14, 165, 233, 0.1);
    color: #38bdf8;
  }

  .about-page .stat-label,
  .about-page .text-muted {
    color: #bdcbe0 !important;
  }

  .about-connect {
    margin-top: 4rem;
    padding-top: 2rem;
    border-top: 1px solid rgba(125, 211, 252, 0.18);
  }

  .about-connect h2 {
    color: #fff;
  }

  .about-connect-link {
    display: inline-flex;
    gap: 0.5rem;
    align-items: center;
    margin-top: 0.5rem;
    padding: 0.7rem 1rem;
    border: 1px solid rgba(125, 211, 252, 0.4);
    border-radius: 999px;
    background: rgba(14, 165, 233, 0.1);
  }

  .github-card {
    cursor: pointer;
    min-height: 150px;
    height: 100%;
    transition: transform 0.25s ease, box-shadow 0.25s ease;
  }

  .text-truncate-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;  
    overflow: hidden;
    height: 2.4rem;
    line-height: 1.2rem;
  }

  @media (max-width: 767px) {
    .about-intro {
      grid-template-columns: 1fr;
    }
  }
</style>

<script>
  (function () {
    // 1. Initialize Animated Counters
    function initCounters() {
      const counters = document.querySelectorAll(".stat-num");
      counters.forEach(counter => {
        const target = parseInt(counter.getAttribute("data-target"), 10);
        const suffix = target >= 100000 ? "k+" : "+";
        const duration = 1800; // 1.8s duration
        const startTime = performance.now();
        
        function updateCounter(currentTime) {
          const elapsedTime = currentTime - startTime;
          const progress = Math.min(elapsedTime / duration, 1);
          // Easing: outQuad
          const easeProgress = progress * (2 - progress);
          
          let currentValue = Math.floor(easeProgress * target);
          
          if (target >= 100000) {
            currentValue = Math.floor(currentValue / 1000);
            counter.textContent = `${currentValue}${suffix}`;
          } else {
            counter.textContent = `${currentValue}${suffix}`;
          }
          
          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          } else {
            if (target >= 100000) {
              counter.textContent = `${target / 1000}${suffix}`;
            } else {
              counter.textContent = `${target}${suffix}`;
            }
          }
        }
        requestAnimationFrame(updateCounter);
      });
    }

    // 2. Fetch GitHub Repos dynamically
    function fetchGitHubActivity() {
      const reposList = document.getElementById("githubReposList");
      if (!reposList) return;

      fetch("https://api.github.com/users/jeffkessie/repos?sort=updated&per_page=12")
        .then(res => {
          if (!res.ok) throw new Error("API Limit reached");
          return res.json();
        })
        .then(repos => {
          // Sort by stars first
          repos.sort((a, b) => b.stargazers_count - a.stargazers_count);
          const topRepos = repos.slice(0, 3);

          if (topRepos.length === 0) {
            showFallbackRepos();
            return;
          }

          reposList.innerHTML = topRepos.map(repo => {
            const date = new Date(repo.updated_at).toLocaleDateString(undefined, {
              month: 'short',
              day: 'numeric',
              year: 'numeric'
            });
            return `
              <div class="col-12 col-md-4">
                <a href="${repo.html_url}" target="_blank" class="text-decoration-none h-100 d-block">
                  <div class="github-card p-3 rounded-3 border bg-glass h-100 d-flex flex-column justify-content-between">
                    <div>
                      <div class="d-flex align-items-center justify-content-between mb-2">
                        <span class="text-white fw-bold small text-truncate d-inline-block" style="max-width: 75%;"><i class="fas fa-code-branch text-sky me-1.5"></i>${repo.name}</span>
                        <span class="badge bg-secondary-subtle border text-muted small">${repo.language || 'Code'}</span>
                      </div>
                      <p class="text-muted mb-0 small lh-sm text-truncate-2">${repo.description || 'No description provided.'}</p>
                    </div>
                    <div class="d-flex align-items-center justify-content-between mt-3 pt-2 border-top border-secondary border-opacity-25 text-muted small">
                      <div>
                        <span class="me-3"><i class="far fa-star me-1 text-warning"></i>${repo.stargazers_count}</span>
                        <span><i class="fas fa-code-branch me-1 text-info"></i>${repo.forks_count}</span>
                      </div>
                      <span class="small text-muted" style="font-size: 0.65rem;">Updated ${date}</span>
                    </div>
                  </div>
                </a>
              </div>
            `;
          }).join('');
        })
        .catch(() => {
          showFallbackRepos();
        });

      function showFallbackRepos() {
        const fallbacks = [
          {
            name: "Jekyll-Theme-Chirpy-Portfolio",
            url: "https://github.com/jeffkessie",
            desc: "Customized portfolio deployment for Cloud Commercial Holdings, utilizing standard Jekyll templates and interactive assets.",
            lang: "HTML",
            stars: 2,
            forks: 0,
            date: "Aug 18, 2026"
          },
          {
            name: "Cloud-Security-Compliance",
            url: "https://github.com/jeffkessie",
            desc: "Audit tools and configuration security configurations for Microsoft Azure and AWS environments.",
            lang: "Shell",
            stars: 3,
            forks: 1,
            date: "Aug 16, 2026"
          },
          {
            name: "Zero-Trust-Architecture-Labs",
            url: "https://github.com/jeffkessie",
            desc: "Lab configurations and infrastructure-as-code modules for demonstrating Zero Trust cloud networking parameters.",
            lang: "HCL",
            stars: 4,
            forks: 0,
            date: "Aug 10, 2026"
          }
        ];

        reposList.innerHTML = fallbacks.map(repo => `
          <div class="col-12 col-md-4">
            <a href="${repo.url}" target="_blank" class="text-decoration-none h-100 d-block">
              <div class="github-card p-3 rounded-3 border bg-glass h-100 d-flex flex-column justify-content-between">
                <div>
                  <div class="d-flex align-items-center justify-content-between mb-2">
                    <span class="text-white fw-bold small text-truncate d-inline-block" style="max-width: 75%;"><i class="fas fa-code-branch text-sky me-1.5"></i>${repo.name}</span>
                    <span class="badge bg-secondary-subtle border text-muted small">${repo.lang}</span>
                  </div>
                  <p class="text-muted mb-0 small lh-sm text-truncate-2">${repo.desc}</p>
                </div>
                <div class="d-flex align-items-center justify-content-between mt-3 pt-2 border-top border-secondary border-opacity-25 text-muted small">
                  <div>
                    <span class="me-3"><i class="far fa-star me-1 text-warning"></i>${repo.stars}</span>
                    <span><i class="fas fa-code-branch me-1 text-info"></i>${repo.forks}</span>
                  </div>
                  <span class="small text-muted" style="font-size: 0.65rem;">Updated ${repo.date}</span>
                </div>
              </div>
            </a>
          </div>
        `).join('');
      }
    }

    // Run both immediately on load
    initCounters();
    fetchGitHubActivity();
  })();
</script>
