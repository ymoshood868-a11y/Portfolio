import { onMounted, ref } from "vue";

export default function useNavigation() {
  const navItems = ref([
    { name: " Home", link: "#home" },
    { name: " About", link: "#about" },
    { name: " Projects", link: "#client-projects" },
    { name: " Services", link: "#services" },
    { name: " Skills", link: "#skills" },
    { name: " Work", link: "#work" },
    { name: " Contact", link: "#contact" }
  ]);

  const isMobileOpen = ref(false);

  const toggleMobile = () => {
    isMobileOpen.value = !isMobileOpen.value;
  };

  return { navItems, isMobileOpen, toggleMobile };
}