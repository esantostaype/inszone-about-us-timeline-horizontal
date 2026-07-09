/* Inszone timeline — vertical scroll drives horizontal movement.
   Same technique as the original demo (GSAP ScrollTrigger + pin), retargeted
   from the multi-panel container onto the single timeline track. */
gsap.registerPlugin(ScrollTrigger);

const section = document.querySelector("#timeline-section");
const track = document.querySelector("#tl-track");
const hint = document.querySelector("#tl-hint");

/* Pin the section and slide the track left by exactly the overflow width, so
   the last milestone lands flush with the right edge when the pin releases.
   `invalidateOnRefresh` recomputes the distance on resize (widths depend on
   the viewport). */
const horizontal = gsap.to(track, {
  x: () => -(track.scrollWidth - window.innerWidth),
  ease: "none",
  scrollTrigger: {
    trigger: section,
    pin: true,
    start: "top top",
    scrub: 1,
    end: () => "+=" + (track.scrollWidth - window.innerWidth),
    invalidateOnRefresh: true,
    onUpdate: (self) => {
      /* Fade the scroll hint out as soon as movement begins. */
      if (hint) hint.style.opacity = self.progress > 0.02 ? "0" : "1";
    }
  }
});
