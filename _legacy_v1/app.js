const suitsData = [
  {
    id: "SUIT_01",
    nameAr: "السيادة الداكنة",
    nameEn: "The Sovereign Midnight",
    line: "The Boardroom",
    lineAr: "خط مجالس الإدارة",
    fabric: "Italian Super 160s Virgin Wool (270 GSM)",
    colorHex: "#121A26",
    construction: "Full Canvas, Double-Breasted 6x2, Peak Lapel 10.5cm, Milanese Buttonhole",
    scarcityAr: "متبقٍ مقعدان للتخصيص من أصل 5 قطع مرقمة",
    scarcityEn: "2 allocation slots remaining out of 5 numbered pieces",
    heroImg: "assets/02_Hero_Editorial_Lookbook.jpg",
    blueprintImg: "assets/01_Technical_Flat_Blueprint.jpg",
    macroImg: "assets/03_Macro_Craftsmanship_Shot.jpg"
  },
  {
    id: "SUIT_02",
    nameAr: "الرمادي المعماري",
    nameEn: "The Architectural Charcoal",
    line: "The Boardroom",
    lineAr: "خط مجالس الإدارة",
    fabric: "Italian Super 150s Sharkskin Wool (280 GSM)",
    colorHex: "#2A2E33",
    construction: "Full Canvas, Single-Breasted 2-Button, Notch Lapel 9.0cm, Side Adjusters",
    scarcityAr: "متبقٍ 3 مقاعد للتخصيص من أصل 5 قطع مرقمة",
    scarcityEn: "3 allocation slots remaining out of 5 numbered pieces",
    heroImg: "assets/SUIT_02_HERO.jpg"
  },
  {
    id: "SUIT_03",
    nameAr: "الأوبسيديان الملكي",
    nameEn: "The Obsidian Tuxedo",
    line: "The Evening",
    lineAr: "خط السهرة والمناسبات الخاصة",
    fabric: "English Barathea Wool (290 GSM)",
    colorHex: "#0B0C0E",
    construction: "Full Canvas, Single-Breasted 1-Button, Grosgrain Shawl Lapel 8.5cm",
    scarcityAr: "متبقٍ مقعد واحد فقط من أصل 3 قطع مرقمة",
    scarcityEn: "1 allocation slot remaining out of 3 numbered pieces",
    heroImg: "assets/SUIT_03_HERO.jpg"
  },
  {
    id: "SUIT_04",
    nameAr: "العاجي الليلي",
    nameEn: "The Nocturne Ivory Dinner Jacket",
    line: "The Evening",
    lineAr: "خط السهرة والمناسبات الخاصة",
    fabric: "Italian Wool-Silk Doeskin (260 GSM)",
    colorHex: "#EAE3D5",
    construction: "Full Canvas, Single-Breasted 1-Button, Satin Peak Lapel 10.0cm",
    scarcityAr: "إصدار حصري: قطعة واحدة لكل مقاس (1-of-1)",
    scarcityEn: "Exclusive Allocation: 1-of-1 per size"
  },
  {
    id: "SUIT_05",
    nameAr: "كشمير الترافرتين",
    nameEn: "The Travertine Cashmere",
    line: "The Private Leisure",
    lineAr: "خط الرفاهية الخاصة والسفر",
    fabric: "100% Pure Cashmere Flannel (310 GSM)",
    colorHex: "#D8CFC2",
    construction: "Unstructured Neapolitan Shoulder, Single-Breasted 2-Button, Patch Pockets",
    scarcityAr: "متبقٍ 3 مقاعد للتخصيص من أصل 5 قطع مرقمة",
    scarcityEn: "3 allocation slots remaining out of 5 numbered pieces",
    heroImg: "assets/SUIT_02_HERO.jpg"
  },
  {
    id: "SUIT_06",
    nameAr: "السنديان الصامت",
    nameEn: "The Smoked Walnut Silk-Linen",
    line: "The Private Leisure",
    lineAr: "خط الرفاهية الخاصة والسفر",
    fabric: "Italian Silk-Linen-Wool Hopsack (240 GSM)",
    colorHex: "#4A3C31",
    construction: "Half Canvas, Soft Natural Shoulder, Patch Pockets, Side Adjusters",
    scarcityAr: "متبقٍ 4 مقاعد للتخصيص من أصل 5 قطع مرقمة",
    scarcityEn: "4 allocation slots remaining out of 5 numbered pieces"
  }
];

let currentLang = "ar";
const suitsGrid = document.getElementById("suitsGrid");
const suitModal = document.getElementById("suitModal");
const modalBody = document.getElementById("modalBody");

function renderSuits(filter = "all") {
  suitsGrid.innerHTML = "";
  const filtered = filter === "all" ? suitsData : suitsData.filter(s => s.line === filter);

  filtered.forEach(suit => {
    const card = document.createElement("div");
    card.className = "suit-card";
    card.innerHTML = `
      <div>
        <div class="suit-swatch" style="${suit.heroImg ? `background-image: url('${suit.heroImg}'); background-size: cover; background-position: center;` : `background-color: ${suit.colorHex};`}">
          <span class="suit-id">${suit.id}</span>
        </div>
        <h3>${currentLang === "ar" ? suit.nameAr : suit.nameEn}</h3>
        <p class="suit-line">${currentLang === "ar" ? suit.lineAr : suit.line}</p>
        <p class="suit-fabric">${suit.fabric}</p>
      </div>
      <div>
        <p class="scarcity-badge">${currentLang === "ar" ? suit.scarcityAr : suit.scarcityEn}</p>
        <button class="btn-gold full-width" onclick="openSuitModal('${suit.id}')">
          ${currentLang === "ar" ? "البطاقة التقنية والتخصيص" : "Technical Spec & Allocation"}
        </button>
      </div>
    `;
    suitsGrid.appendChild(card);
  });
}

window.openSuitModal = function(id) {
  const suit = suitsData.find(s => s.id === id);
  if (!suit) return;
  modalBody.innerHTML = `
    <span class="section-tag">${suit.id} · ${currentLang === "ar" ? suit.lineAr : suit.line}</span>
    <h2 style="font-family: 'Amiri', serif; color: var(--travertine); margin-bottom: 1rem;">
      ${currentLang === "ar" ? suit.nameAr : suit.nameEn}
    </h2>
    <p style="color: var(--gold); margin-bottom: 1rem;">${currentLang === "ar" ? suit.scarcityAr : suit.scarcityEn}</p>
    <p style="color: var(--text-muted); margin-bottom: 0.75rem;"><strong>Fabric:</strong> ${suit.fabric}</p>
    <p style="color: var(--text-muted); margin-bottom: 1.5rem;"><strong>Architecture:</strong> ${suit.construction}</p>
    ${suit.heroImg ? `
      <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.75rem; margin-bottom: 1.5rem;">
        <img src="${suit.heroImg}" alt="Hero" style="width: 100%; height: 110px; object-fit: cover; border: 1px solid rgba(184,159,114,0.3);" />
        <img src="${suit.blueprintImg}" alt="Blueprint" style="width: 100%; height: 110px; object-fit: cover; border: 1px solid rgba(184,159,114,0.3);" />
        <img src="${suit.macroImg}" alt="Macro" style="width: 100%; height: 110px; object-fit: cover; border: 1px solid rgba(184,159,114,0.3);" />
      </div>
    ` : ""}
    <a href="#concierge" class="btn-gold full-width" onclick="closeSuitModal()">
      ${currentLang === "ar" ? "طلب تخصيص هذه القطعة" : "Request Private Allocation"}
    </a>
  `;
  suitModal.classList.remove("hidden");
};

window.closeSuitModal = function() {
  suitModal.classList.add("hidden");
};

document.getElementById("closeModal").addEventListener("click", closeSuitModal);

document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderSuits(btn.dataset.filter);
  });
});

document.getElementById("langToggle").addEventListener("click", () => {
  currentLang = currentLang === "ar" ? "en" : "ar";
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
  document.getElementById("langToggle").textContent = currentLang === "ar" ? "EN" : "AR";

  document.querySelectorAll("[data-ar]").forEach(el => {
    el.textContent = currentLang === "ar" ? el.dataset.ar : el.dataset.en;
  });

  const activeFilter = document.querySelector(".filter-btn.active").dataset.filter;
  renderSuits(activeFilter);
});

document.getElementById("conciergeForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("clientName").value.trim();
  const title = document.getElementById("clientTitle").value.trim();
  const reqType = document.getElementById("requestType").value;
  const suit = document.getElementById("suitSelect").value;

  const msg = `تحية طيبة لمكتب الكونسيرج الخاص في دار نفيس.\nالاسم: ${name}${title ? `\nالصفة: ${title}` : ""}\nنوع الطلب: ${reqType}\nالقطعة المختارة: ${suit}`;
  const out = document.getElementById("conciergeOutput");
  out.innerHTML = `<strong>تم تجهيز رسالة الكونسيرج الخاصة بك:</strong><br><br><pre style="white-space: pre-wrap; font-family: inherit;">${msg}</pre>`;
  out.classList.remove("hidden");
});

renderSuits();

// Initialize Lenis Smooth Scroll & GSAP Editorial Animations
window.addEventListener("load", () => {
  if (typeof Lenis !== "undefined") {
    const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  if (typeof gsap !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
    const tl = gsap.timeline();
    tl.to(".preloader-line span", { width: "100%", duration: 0.9, ease: "power2.inOut" })
      .to("#preloader", { yPercent: -100, duration: 0.85, ease: "power4.inOut", delay: 0.15 })
      .from(".hero-content > *", { y: 28, opacity: 0, duration: 0.8, stagger: 0.12, ease: "power3.out" }, "-=0.35");

    gsap.utils.toArray(".pillar-card, .suit-card").forEach((card) => {
      gsap.from(card, {
        scrollTrigger: { trigger: card, start: "top 88%", once: true },
        y: 30,
        opacity: 0,
        duration: 0.75,
        ease: "power2.out"
      });
    });
  } else {
    const pre = document.getElementById("preloader");
    if (pre) pre.style.display = "none";
  }
});
