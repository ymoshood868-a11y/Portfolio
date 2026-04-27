import { onMounted } from "vue";

export default function useCursor() {
  onMounted(() => {
    const dot = document.querySelector(".cursor-dot");
    const outline = document.querySelector(".cursor-outline");

    document.addEventListener("mousemove", (e) => {
      dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      outline.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    });
  });
}