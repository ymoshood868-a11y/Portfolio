import { onMounted } from "vue";
import Typed from "typed.js";
import AOS from "aos";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

export default function useAnimations() {
  onMounted(() => {
    // AOS
    AOS.init({ duration: 800, once: false, mirror: true });

    // Typed
    new Typed("#typed-output", {
      strings: [
        "Front-End Developer",
        "UI/UX Designer",
        "Creative Technologist",
        "Animation Expert"
      ],
      typeSpeed: 70,
      backSpeed: 40,
      loop: true
    });

    // GSAP
    gsap.registerPlugin(ScrollTrigger);

    document.querySelectorAll(".skill-fill").forEach((fill) => {
      ScrollTrigger.create({
        trigger: fill,
        start: "top 80%",
        onEnter: () => {
          fill.style.width = fill.dataset.width + "%";
        },
        once: true
      });
    });

    // counters
    const counters = document.querySelectorAll(".counter");

    const animate = (el) => {
      const target = +el.dataset.target;
      let current = 0;
      const step = target / 70;

      const update = () => {
        if (current < target) {
          current += step;
          el.innerText = Math.ceil(current);
          requestAnimationFrame(update);
        } else {
          el.innerText = target;
        }
      };

      update();
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) animate(entry.target);
      });
    });

    counters.forEach((c) => observer.observe(c));
  });
}