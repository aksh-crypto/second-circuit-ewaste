const journeySlides = [
  {
    kicker: "STEP 01 — FIND LOCAL GUIDANCE",
    title: "Find a local route.",
    description: "This public page does not collect requests. Check your local authority’s official guidance and confirm accepted items before arranging a drop-off.",
    points: ["Look for municipal or regulator guidance", "Confirm which items and batteries are accepted", "No personal details are collected here"],
    icon: "#icon-box",
    caption: "Local routes\nstart here"
  },
  {
    kicker: "STEP 02 — KEEP PEOPLE SAFE",
    title: "Check safety and data.",
    description: "Before transfer, remove personal data and flag any damaged equipment. Swollen or leaking batteries need specialist local guidance—not ordinary collection.",
    points: ["Back up and securely erase personal data", "Remove SIM and memory cards", "Don’t handle damaged batteries casually"],
    icon: "#icon-lock",
    caption: "Prepare it\nwith care"
  },
  {
    kicker: "STEP 03 — CHOOSE THE RIGHT ROUTE",
    title: "Reuse comes before recovery.",
    description: "Where practical and safe, working equipment may be prepared for another user. Items that cannot be reused should be directed to an appropriate downstream processor.",
    points: ["Assess condition and repair potential", "Confirm local acceptance before collection", "Use permitted or certified processors where available"],
    icon: "#icon-box",
    caption: "Repair · reuse\n· recover"
  },
  {
    kicker: "STEP 04 — ASK ABOUT THE OUTCOME",
    title: "Look for evidence.",
    description: "A drop-off alone does not prove that an item was reused or recycled. Ask the provider how it handles equipment and whether it can explain the downstream route.",
    points: ["Ask where equipment is sent", "Look for treatment records where available", "Avoid unverified impact or recycling claims"],
    icon: "#icon-leaf",
    caption: "Track the\nreal outcome"
  }
];

let activeSlide = 0;
const dots = [...document.querySelectorAll(".journey-dot")];

function showSlide(index) {
  activeSlide = (index + journeySlides.length) % journeySlides.length;
  const slide = journeySlides[activeSlide];
  document.querySelector("#slide-current").textContent = String(activeSlide + 1).padStart(2, "0");
  document.querySelector("#journey-kicker").textContent = slide.kicker;
  document.querySelector("#journey-title").textContent = slide.title;
  document.querySelector("#journey-description").textContent = slide.description;
  document.querySelector("#journey-list").innerHTML = slide.points.map(point =>
    `<li><svg aria-hidden="true"><use href="#icon-check"></use></svg>${point}</li>`
  ).join("");
  document.querySelector(".journey-icon use").setAttribute("href", slide.icon);
  document.querySelector(".journey-illustration-caption").textContent = slide.caption;
  dots.forEach((dot, i) => {
    dot.classList.toggle("is-active", i === activeSlide);
    dot.setAttribute("aria-pressed", String(i === activeSlide));
  });
}

document.querySelector("#slide-prev").addEventListener("click", () => showSlide(activeSlide - 1));
document.querySelector("#slide-next").addEventListener("click", () => showSlide(activeSlide + 1));
dots.forEach(dot => dot.addEventListener("click", () => showSlide(Number(dot.dataset.slide))));

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#primary-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  nav.classList.toggle("is-open", !isOpen);
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
