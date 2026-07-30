// ---- Header scroll state ----
const header = document.getElementById('site-header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
}, { passive:true });

// ---- Fade-up on scroll ----
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in-view'); observer.unobserve(e.target); }
  });
}, { threshold:0.15 });
document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// ---- Hero video: respect reduced-motion and pause off-screen ----
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const heroVideo = document.querySelector('.hero-video');

if (heroVideo) {
  if (prefersReduced) {
    heroVideo.removeAttribute('autoplay');
    heroVideo.pause();
  } else {
    // Pause the video when the hero scrolls out of view to save battery/CPU.
    const heroObserver = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) heroVideo.play().catch(() => {});
        else heroVideo.pause();
      });
    }, { threshold:0.1 });
    heroObserver.observe(heroVideo);
  }
}
const chatBtn = document.querySelector(".chat-btn");
const hero = document.querySelector(".hero");

window.addEventListener("scroll", () => {
    const heroBottom = hero.offsetTop + hero.offsetHeight;

    if (window.scrollY > heroBottom - 100) {
        chatBtn.style.opacity = "0";
        chatBtn.style.pointerEvents = "none";
    } else {
        chatBtn.style.opacity = "1";
        chatBtn.style.pointerEvents = "auto";
    }
});