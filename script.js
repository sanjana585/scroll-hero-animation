gsap.registerPlugin(ScrollTrigger);

/* -----------------------
   Intro Animation
------------------------ */

gsap.to(".headline", {
  opacity: 1,
  y: -20,
  duration: 1.2,
  ease: "power2.out"
});

gsap.to(".stat", {
  opacity: 1,
  y: 0,
  duration: 1,
  stagger: 0.3,
  delay: 0.6,
  ease: "power2.out"
});

/* -----------------------
   Scroll-Based Animation
------------------------ */

gsap.to(".main-visual", {
  y: -250,
  scale: 1.2,
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "bottom top",
    scrub: true
  }
});