/* =========================================
   1. MENU MOBILE
   ========================================= */

const burger = document.getElementById("burger");
const menu = document.getElementById("menu");


function setMenu(open) {

  menu.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute(
    "aria-label",
    open ? "Fermer le menu" : "Ouvrir le menu"
  );

}


burger.addEventListener("click", function () {

  const isOpen = menu.classList.contains("open");

  setMenu(!isOpen);

});


// Referme le menu après un clic sur un lien
menu.querySelectorAll("a").forEach(function (link) {

  link.addEventListener("click", function () {
    setMenu(false);
  });

});


// Referme le menu avec la touche Échap
document.addEventListener("keydown", function (event) {

  if (event.key === "Escape") {
    setMenu(false);
  }

});


/* =========================================
   2. OMBRE DE L’EN-TÊTE AU DÉFILEMENT
   ========================================= */

const header = document.getElementById("header");


function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 10);
}

window.addEventListener("scroll", updateHeader, { passive: true });

updateHeader();


/* =========================================
   3. LIEN ACTIF SELON LA SECTION AFFICHÉE
   ========================================= */

const links = document.querySelectorAll(".menu a[href^='#']");
const sections = document.querySelectorAll("main section[id]");


const spy = new IntersectionObserver(

  function (entries) {

    entries.forEach(function (entry) {

      if (!entry.isIntersecting) {
        return;
      }

      links.forEach(function (link) {

        const isCurrent =
          link.getAttribute("href") === "#" + entry.target.id;

        link.classList.toggle("active", isCurrent);

      });

    });

  },

  { rootMargin: "-45% 0px -50% 0px" }

);


sections.forEach(function (section) {
  spy.observe(section);
});
