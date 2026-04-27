import { onMounted } from "vue";

export default function useScroll() {
  onMounted(() => {
    window.addEventListener("scroll", () => {
      const winScroll = document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - window.innerHeight;

      const scrolled = (winScroll / height) * 100;

      const bar = document.getElementById("scrollProgress");
      if (bar) bar.style.width = scrolled + "%";

      const navbar = document.getElementById("navbar");
      if (navbar) {
        if (window.scrollY > 50) navbar.classList.add("scrolled");
        else navbar.classList.remove("scrolled");
      }
    });
  });
}
