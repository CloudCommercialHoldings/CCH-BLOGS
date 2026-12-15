(() => {
  "use strict";

  const body = document.body;
  const scrollScene = document.querySelector(".journey-scroll");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mobile = window.matchMedia("(max-width: 767px)");

  if (!scrollScene || reduceMotion.matches || !window.gsap || !window.ScrollTrigger) {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  const revealStaticJourney = () => {
    const clouds = gsap.utils.toArray(".journey-static-cloud");
    const mobileCar = document.querySelector(".journey-mobile-rail img");

    clouds.forEach((cloud) => {
      gsap.fromTo(
        cloud,
        { autoAlpha: 0.35, y: 48, scale: 0.94 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: cloud,
            start: "top 88%",
            end: "center 58%",
            scrub: 0.65
          }
        }
      );
    });

    if (mobileCar) {
      gsap.to(mobileCar, {
        rotation: 4,
        y: 12,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        duration: 1.25
      });
    }
  };

  if (mobile.matches || !window.MotionPathPlugin) {
    revealStaticJourney();
    return;
  }

  gsap.registerPlugin(MotionPathPlugin);
  body.classList.add("journey-motion");

  const intro = document.querySelector(".journey-intro");
  const track = document.querySelector(".journey-track");
  const coaster = document.querySelector("#journey-coaster");
  const aws = document.querySelector(".journey-node-aws");
  const azure = document.querySelector(".journey-node-azure");
  const gcp = document.querySelector(".journey-node-gcp");
  const finale = document.querySelector(".journey-finale");
  const city = document.querySelector(".journey-city-horizon");
  const sky = document.querySelector(".journey-sky");
  const rails = gsap.utils.toArray(".journey-rail");

  if (!intro || !track || !coaster || !aws || !azure || !gcp || !finale) {
    body.classList.remove("journey-motion");
    return;
  }

  gsap.set(coaster, {
    transformOrigin: "50% 55%",
    scale: 0.72,
    motionPath: {
      path: "#journey-motion-path",
      align: "#journey-motion-path",
      alignOrigin: [0.5, 0.55],
      autoRotate: false,
      end: 0.015
    }
  });
  gsap.set(aws, { autoAlpha: 1, scale: 1, filter: "blur(0px)" });
  gsap.set([azure, gcp], { autoAlpha: 0, scale: 0.72, filter: "blur(12px)" });
  gsap.set(finale, { autoAlpha: 0, yPercent: 8, scale: 0.94 });
  gsap.set(city, { autoAlpha: 0, y: 36 });
  gsap.set(rails, { strokeDasharray: 1900, strokeDashoffset: 1900 });

  const timeline = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: scrollScene,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.75,
      invalidateOnRefresh: true,
      anticipatePin: 1
    }
  });

  timeline
    .to(rails, { strokeDashoffset: 0, duration: 9.6 }, 0)
    .to(
      coaster,
      {
        motionPath: {
          path: "#journey-motion-path",
          align: "#journey-motion-path",
          alignOrigin: [0.5, 0.55],
          autoRotate: false,
          start: 0.015,
          end: 1
        },
        duration: 10
      },
      0
    )
    .to(intro, { autoAlpha: 0, y: -36, duration: 1.1, ease: "power2.in" }, 0.55)
    .to(aws, { scale: 1.035, duration: 1.2, ease: "sine.inOut" }, 0.55)
    .to(aws, { autoAlpha: 0, scale: 1.14, filter: "blur(8px)", duration: 0.7, ease: "power2.in" }, 2.75)
    .fromTo(
      azure,
      { autoAlpha: 0, scale: 0.7, filter: "blur(14px)" },
      { autoAlpha: 1, scale: 1, filter: "blur(0px)", duration: 0.85, ease: "power3.out" },
      3.05
    )
    .to(azure, { scale: 1.035, duration: 1.35, ease: "sine.inOut" }, 3.9)
    .to(azure, { autoAlpha: 0, scale: 1.14, filter: "blur(8px)", duration: 0.7, ease: "power2.in" }, 5.35)
    .fromTo(
      gcp,
      { autoAlpha: 0, scale: 0.7, filter: "blur(14px)" },
      { autoAlpha: 1, scale: 1, filter: "blur(0px)", duration: 0.85, ease: "power3.out" },
      5.7
    )
    .to(gcp, { scale: 1.035, duration: 1.45, ease: "sine.inOut" }, 6.55)
    .to(gcp, { autoAlpha: 0, scale: 1.14, filter: "blur(8px)", duration: 0.75, ease: "power2.in" }, 8.1)
    .to(coaster, { autoAlpha: 0.22, scale: 0.5, duration: 0.8, ease: "power2.in" }, 8.7)
    .to(track, { autoAlpha: 0.22, filter: "blur(3px)", duration: 0.8 }, 8.7)
    .to(
      sky,
      {
        filter: "hue-rotate(18deg) brightness(1.08)",
        duration: 9.5,
        ease: "sine.inOut"
      },
      0
    )
    .to(city, { autoAlpha: 0.82, y: 0, duration: 1.1, ease: "power2.out" }, 8.35)
    .to(
      finale,
      {
        autoAlpha: 1,
        yPercent: 0,
        scale: 1,
        duration: 0.9,
        ease: "power3.out"
      },
      8.75
    );

  const refresh = () => ScrollTrigger.refresh();
  window.addEventListener("load", refresh, { once: true });
  window.addEventListener("resize", refresh, { passive: true });
})();
