/* ==========================================================================
   Bharatanatyam Cultural Showcase — Interactive Modules
   1. Mobile navigation & scroll-spy
   2. Navarasa (9 emotions) explorer
   3. Hasta Mudra (Asamyuta & Samyuta) filterable gallery & inspector
   4. Interactive Adi Tala (8-beat) Web Audio metronome & Solkattu visualizer
   5. Margam 7-stage recital explorer
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Navigation & Scroll-Spy
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");
  const navLinks = Array.from(document.querySelectorAll(".primary-nav a"));

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  /* ------------------------------------------------------------------------
     2. Navarasa Explorer
     ------------------------------------------------------------------------ */
  const navarasas = [
    {
      id: "shringara",
      name: "Shringara",
      english: "Love, Beauty & Bhakti",
      colorName: "Shyama (Deep Emerald-Indigo)",
      swatch: "#1b6b5c",
      deity: "Lord Vishnu",
      description:
        "Often called Rasaraja (king of emotions), Shringara spans romantic longing, tender affection, and spiritual devotion (Madhura Bhakti) toward the Divine.",
      expressionCue:
        "Softly parted lips, arched brows, graceful side-glances (Kataksha), and fluid wrist movements.",
      exampleMoment:
        "A Nayika waiting beneath a flowering grove for Lord Krishna at twilight in a Padam."
    },
    {
      id: "hasya",
      name: "Hasya",
      english: "Joy, Mirth & Playfulness",
      colorName: "Sita (Pure White)",
      swatch: "#e8e3d5",
      deity: "Pramatha Ganas",
      description:
        "Lighthearted humor, affectionate teasing, and gentle laughter. In classical dance, Hasya often shines through playful childhood episodes of Krishna or Murugan.",
      expressionCue:
        "Bright, crinkled eyes, raised cheeks, quick head tilts (Sundari), and buoyant rhythmic bounce.",
      exampleMoment:
        "Young Krishna teasing the gopis after playfully hiding their butter pots."
    },
    {
      id: "karuna",
      name: "Karuna",
      english: "Compassion & Pathos",
      colorName: "Kapota (Dove Grey)",
      swatch: "#8b929a",
      deity: "Yama",
      description:
        "Deep empathy, sorrow at separation, or tender mercy toward another's suffering—a cornerstone of expressive Varnams and Kirtanams.",
      expressionCue:
        "Downcast or glistening gaze, gently drooping shoulders, and slow, heavy exhalation.",
      exampleMoment:
        "Sita reflecting in Ashoka Vatika or a devotee pleading for grace in a soulful Varnam."
    },
    {
      id: "raudra",
      name: "Raudra",
      english: "Fury & Righteous Wrath",
      colorName: "Rakta (Vibrant Crimson)",
      swatch: "#b52323",
      deity: "Rudra (Shiva)",
      description:
        "Blazing anger directed against injustice or cosmic disorder—never petty irritation, but fierce protective power.",
      expressionCue:
        "Widened eyes (Raudra Drishti), furrowed brows, flared nostrils, and sharp, grounded foot stamps.",
      exampleMoment:
        "Goddess Durga confronting Mahishasura or Shiva opening His third eye."
    },
    {
      id: "veera",
      name: "Veera",
      english: "Heroism & Noble Courage",
      colorName: "Gaura (Radiant Saffron-Gold)",
      swatch: "#d98a26",
      deity: "Indra",
      description:
        "Steadfast bravery, dignity, generosity, and moral resolve. Veera radiates upright stature and fearless poise.",
      expressionCue:
        "Lifted chin, steady unwavering gaze, broad chest expansion, and commanding Shikhara or Mushti hastas.",
      exampleMoment:
        "Rama stringing Shiva's mighty bow or Arjuna standing firm on the battlefield."
    },
    {
      id: "bhayanaka",
      name: "Bhayanaka",
      english: "Fear & Trembling Awe",
      colorName: "Krishna (Charcoal Black)",
      swatch: "#41454d",
      deity: "Kala (Time)",
      description:
        "Sudden terror, vulnerability, or overwhelming awe before an unstoppable force of nature or divinity.",
      expressionCue:
        "Darting side-to-side eyes, retracted torso, trembling hands, and quick backward steps.",
      exampleMoment:
        "Yashoda trembling in awe upon glimpsing the entire cosmos inside baby Krishna's mouth."
    },
    {
      id: "bibhatsa",
      name: "Bibhatsa",
      english: "Aversion & Revulsion",
      colorName: "Nila (Deep Indigo)",
      swatch: "#2c4678",
      deity: "Mahakala",
      description:
        "Moral or sensory recoil from cruelty, impurity, or deceit—portrayed with stylized clarity rather than realism.",
      expressionCue:
        "Slightly wrinkled nose, narrowed eyes turning away, and palms pushing outward in rejection.",
      exampleMoment:
        "A sage or heroine rejecting vanity, greed, or unrighteousness."
    },
    {
      id: "adbhuta",
      name: "Adbhuta",
      english: "Wonder & Transcendent Marvel",
      colorName: "Peeta (Golden Yellow)",
      swatch: "#e5b83b",
      deity: "Brahma",
      description:
        "Pure astonishment at witnessing beauty, divine miracles, or the vastness of creation.",
      expressionCue:
        "Wide luminous eyes, lifted eyebrows, slightly parted lips, and blooming Alapadma hands.",
      exampleMoment:
        "Devas beholding Lord Shiva's cosmic Tandava dance at Chidambaram."
    },
    {
      id: "shanta",
      name: "Shanta",
      english: "Serenity & Spiritual Peace",
      colorName: "Shukla (Luminous Pearl)",
      swatch: "#dcd4c4",
      deity: "Narayana",
      description:
        "Added by later aestheticians as the ninth Rasa—inner stillness, equanimity, and liberation beyond turbulent emotion.",
      expressionCue:
        "Half-closed serene eyelids, relaxed brow, balanced spine, and meditative Anjali or Dhyana poise.",
      exampleMoment:
        "The quiet spiritual stillness that closes a devotional Kirtanam or recital."
    }
  ];

  const rasaSelector = document.getElementById("rasaSelector");
  const rasaStage = document.getElementById("rasaStage");
  let activeRasaId = navarasas[0].id;

  function renderNavarasa() {
    if (!rasaSelector || !rasaStage) return;

    rasaSelector.innerHTML = navarasas
      .map(
        (r) => `
        <button
          type="button"
          class="rasa-btn ${r.id === activeRasaId ? "active" : ""}"
          data-rasa="${r.id}"
          role="tab"
          aria-selected="${r.id === activeRasaId}"
        >
          <span class="rasa-btn-swatch" style="background:${r.swatch}" aria-hidden="true"></span>
          <span class="rasa-btn-name">${r.name}</span>
          <span class="rasa-btn-en">${r.english}</span>
        </button>
      `
      )
      .join("");

    const current = navarasas.find((r) => r.id === activeRasaId) || navarasas[0];
    rasaStage.innerHTML = `
      <div class="rasa-stage-top">
        <span class="rasa-pill">
          <span class="rasa-btn-swatch" style="background:${current.swatch}" aria-hidden="true"></span>
          ${current.colorName}
        </span>
        <span class="rasa-pill">Deity: ${current.deity}</span>
      </div>
      <h3>${current.name} — <em>${current.english}</em></h3>
      <p class="rasa-meaning">${current.description}</p>
      <div class="rasa-meta">
        <div class="rasa-meta-box">
          <strong>Abhinaya &amp; Gaze Cue</strong>
          <span>${current.expressionCue}</span>
        </div>
        <div class="rasa-meta-box">
          <strong>Classic Stage Moment</strong>
          <span>${current.exampleMoment}</span>
        </div>
      </div>
    `;
  }

  if (rasaSelector) {
    rasaSelector.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-rasa]");
      if (!btn) return;
      activeRasaId = btn.dataset.rasa;
      renderNavarasa();
    });
    renderNavarasa();
  }

  /* ------------------------------------------------------------------------
     3. Hasta Mudras Gallery & Inspector
     ------------------------------------------------------------------------ */
  const mudraSvgs = {
    pataka: `<svg viewBox="0 0 64 64" width="42" height="42" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 52V28c0-2 3-2 3 0V14c0-2 3-2 3 0v14V11c0-2 3-2 3 0v17V13c0-2 3-2 3 0v15V18c0-2 3-2 3 0v22c0 8-5 12-11 12h-4z"/><path d="M22 36l-5-7c-1-1.5 1-3 2.5-1.8L22 31"/></svg>`,
    tripataka: `<svg viewBox="0 0 64 64" width="42" height="42" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 52V14c0-2 3-2 3 0v14V11c0-2 3-2 3 0v17"/><path d="M28 28c3 0 5 3 5 6v3c0 2-3 2-3 0"/><path d="M33 28V17c0-2 3-2 3 0v23c0 8-5 12-11 12h-3"/><path d="M22 36l-5-7c-1-1.5 1-3 2.5-1.8L22 31"/></svg>`,
    kartarimukha: `<svg viewBox="0 0 64 64" width="42" height="42" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M24 52V32l-6-17c-.8-2 2-3 3-1l5 14 6-15c1-2 3.8-.8 3 1.2L29 32v4"/><path d="M29 34c4-2 9 1 9 6v2c0 6-4 10-10 10h-4"/><circle cx="33" cy="39" r="3"/></svg>`,
    mayura: `<svg viewBox="0 0 64 64" width="42" height="42" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M24 52V14c0-2 3-2 3 0v14V11c0-2 3-2 3 0v17"/><path d="M30 28c1-4 5-6 8-3 2 2 1 6-2 7"/><path d="M36 26V16c0-2 3-2 3 0v24c0 8-5 12-11 12h-4"/><circle cx="24" cy="29" r="3.5"/></svg>`,
    ardhachandra: `<svg viewBox="0 0 64 64" width="42" height="42" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M26 52V14c0-2 3-2 3 0v13V11c0-2 3-2 3 0v16V13c0-2 3-2 3 0v15V18c0-2 3-2 3 0v22c0 8-5 12-12 12z"/><path d="M26 38C18 35 14 28 14 21c2 0 4 2 6 6l6 5"/></svg>`,
    mushti: `<svg viewBox="0 0 64 64" width="42" height="42" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="20" y="23" width="22" height="22" rx="8"/><path d="M25 23v8M31 23v8M37 23v8"/><path d="M21 35h16c2 0 3 3 0 3H25"/><path d="M24 45v7h14v-7"/></svg>`,
    shikhara: `<svg viewBox="0 0 64 64" width="42" height="42" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="23" y="28" width="20" height="19" rx="7"/><path d="M23 32V14c0-2.5 4-2.5 4 0v14"/><path d="M28 28v7M33 28v7M38 28v7"/><path d="M26 47v5h14v-5"/></svg>`,
    katakamukha: `<svg viewBox="0 0 64 64" width="42" height="42" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="25" cy="24" r="6"/><path d="M31 24l7-10c1-1.5 3.5-.3 2.5 1.5L35 28"/><path d="M34 29l9-6c1.5-1 3 1.2 1.5 2.5L36 34"/><path d="M22 30v14c0 5 4 8 10 8s10-4 10-10v-8"/></svg>`,
    alapadma: `<svg viewBox="0 0 64 64" width="42" height="42" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M32 52V38"/><path d="M26 52c-4-4-7-10-7-16l-6-10"/><path d="M23 34l-3-16"/><path d="M30 33l1-19"/><path d="M36 34l6-15"/><path d="M40 38l10-9"/><path d="M22 44c3 5 15 6 20-2"/></svg>`,
    mrigashirsha: `<svg viewBox="0 0 64 64" width="42" height="42" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 50V14c0-2 3-2 3 0v18"/><path d="M23 32c4-5 10-4 13 0"/><path d="M36 32c4 2 4 8 0 11H24"/><path d="M40 31V15c0-2 3-2 3 0v23c0 8-5 12-12 12h-11"/></svg>`,
    anjali: `<svg viewBox="0 0 64 64" width="42" height="42" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M32 10c-5 8-8 18-8 29 0 6 3 11 8 13 5-2 8-7 8-13 0-11-3-21-8-29z"/><path d="M32 10v42"/><path d="M24 39l-3 12M40 39l3 12"/></svg>`,
    kapota: `<svg viewBox="0 0 64 64" width="42" height="42" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M32 14c-9 6-14 16-12 26 2 8 7 12 12 12s10-4 12-12c2-10-3-20-12-26z"/><path d="M24 38c3 3 13 3 16 0"/></svg>`,
    pushpaputa: `<svg viewBox="0 0 64 64" width="42" height="42" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 32c5 12 14 16 20 16s15-4 20-16"/><path d="M12 32c6-4 14-3 20 2 6-5 14-6 20-2"/><path d="M32 34v14"/></svg>`,
    matsya: `<svg viewBox="0 0 64 64" width="42" height="42" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 32c8-10 22-10 30 0-8 10-22 10-30 0z"/><path d="M44 32l8-7v14l-8-7z"/><circle cx="23" cy="30" r="1.8" fill="currentColor"/></svg>`,
    garuda: `<svg viewBox="0 0 64 64" width="42" height="42" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M32 34c-8-10-18-12-24-6 4 8 12 12 24 8"/><path d="M32 34c8-10 18-12 24-6-4 8-12 12-24 8"/><path d="M29 36c0 5 3 10 3 14 0-4 3-9 3-14"/></svg>`,
    nagabandha: `<svg viewBox="0 0 64 64" width="42" height="42" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 48c0-14 8-22 12-30 4 8 12 16 12 30"/><path d="M24 22c3-5 13-5 16 0"/><path d="M18 36l28-12M46 36L18 24"/></svg>`
  };

  const mudras = [
    {
      id: "pataka",
      name: "Pataka",
      translation: "The Flag",
      category: "asamyuta",
      svg: mudraSvgs.pataka,
      formation:
        "All four fingers are held straight and pressed closely together, while the thumb bends slightly inward toward the base of the index finger.",
      viniyoga: ["Clouds & Forest", "River & Ocean", "Blessing & Wind", "Opening Doors", "Sunlight"],
      context:
        "The first and most fundamental Asamyuta Hasta; used both in pure Nritta arm extensions and narrative scenes."
    },
    {
      id: "tripataka",
      name: "Tripataka",
      translation: "Three-Part Flag",
      category: "asamyuta",
      svg: mudraSvgs.tripataka,
      formation:
        "Start from Pataka and bend the ring finger sharply downward toward the palm while keeping the remaining fingers upright.",
      viniyoga: ["Royal Crown", "Tree", "Vajra (Thunderbolt)", "Lamp Flame", "Tilaka on Forehead"],
      context:
        "Iconic in Nataraja imagery and kingly characterizations, symbolizing crowns, trees, and sacred flames."
    },
    {
      id: "kartarimukha",
      name: "Kartarimukha",
      translation: "Scissor Blades",
      category: "asamyuta",
      svg: mudraSvgs.kartarimukha,
      formation:
        "From Tripataka, separate the index and middle fingers into a V-shape while the thumb holds down the ring and little fingers.",
      viniyoga: ["Separation", "Lightning", "Corner of the Eye", "Opposition", "Falling Leaves"],
      context:
        "Visually sharp and dynamic, often depicting separation of lovers or flashing lightning."
    },
    {
      id: "mayura",
      name: "Mayura",
      translation: "The Peacock",
      category: "asamyuta",
      svg: mudraSvgs.mayura,
      formation:
        "Touch the tip of the thumb to the tip of the ring finger while extending the index, middle, and little fingers upward.",
      viniyoga: ["Peacock Feather", "Applying Kajal", "Tilaka", "Wiping Tears", "Sacred River"],
      context:
        "A signature gesture in Krishna stories (depicting his peacock feather) and delicate facial adornment."
    },
    {
      id: "ardhachandra",
      name: "Ardhachandra",
      translation: "Crescent Moon",
      category: "asamyuta",
      svg: mudraSvgs.ardhachandra,
      formation:
        "From Pataka, stretch the thumb outward away from the four closed fingers to create a clean crescent curve.",
      viniyoga: ["Crescent Moon", "Meditation", "Waist", "Consecration", "Greeting"],
      context:
        "Evokes the crescent moon adorning Lord Shiva's hair and sacred bathing/offering rituals."
    },
    {
      id: "mushti",
      name: "Mushti",
      translation: "The Fist",
      category: "asamyuta",
      svg: mudraSvgs.mushti,
      formation:
        "Curl all four fingers firmly into the palm and wrap the thumb across the middle phalanges.",
      viniyoga: ["Steadfastness", "Holding Weapons", "Wrestling", "Grasping Hair", "Strength"],
      context:
        "Conveys determination, physical power, and heroic resolve in Veera and Raudra scenes."
    },
    {
      id: "shikhara",
      name: "Shikhara",
      translation: "Temple Spire",
      category: "asamyuta",
      svg: mudraSvgs.shikhara,
      formation:
        "From Mushti, lift the thumb straight upward like a temple tower or peak.",
      viniyoga: ["Bow & Arrow", "Lord Shiva", "Questioning", "Pillar", "Heroic Husband"],
      context:
        "Used constantly to represent Rama's bow, temple gopurams, or affirming 'Yes / Who is it?'."
    },
    {
      id: "katakamukha",
      name: "Katakamukha",
      translation: "Opening in a Bracelet",
      category: "asamyuta",
      svg: mudraSvgs.katakamukha,
      formation:
        "Bring the tips of the thumb, index, and middle fingers together in a delicate circle while the ring and little fingers lift gracefully.",
      viniyoga: ["Plucking Flowers", "Holding a Garland", "Drawing a Bowstring", "Offering Betel", "Mirror"],
      context:
        "One of the most recognizable gestures in Bharatanatyam, frequently held near the chest in Nritta."
    },
    {
      id: "alapadma",
      name: "Alapadma",
      translation: "Blooming Lotus",
      category: "asamyuta",
      svg: mudraSvgs.alapadma,
      formation:
        "Spread and curl all five fingers gracefully outward in a spiral fan, starting from the little finger.",
      viniyoga: ["Full-Bloomed Lotus", "Full Moon", "Beauty", "Offering Praise", "Circular Mirror"],
      context:
        "Radiates openness, wonder, and blossoming beauty at the climax of melodic phrases."
    },
    {
      id: "mrigashirsha",
      name: "Mrigashirsha",
      translation: "Head of the Deer",
      category: "asamyuta",
      svg: mudraSvgs.mrigashirsha,
      formation:
        "Extend the thumb and little finger straight up like antlers while bending the middle three fingers forward together.",
      viniyoga: ["Deer", "Cheek / Face", "Calling Someone", "Lute (Veena)", "Fearful Glance"],
      context:
        "Essential in Ramayana storytelling (the golden deer Maricha) and depicting gentle feminine grace."
    },
    {
      id: "anjali",
      name: "Anjali",
      translation: "Sacred Salutation",
      category: "samyuta",
      svg: mudraSvgs.anjali,
      formation:
        "Press both Pataka palms cleanly together in front of the heart, forehead, or above the crown.",
      viniyoga: ["Saluting Deities (Above Head)", "Honoring Guru (Forehead)", "Greeting Guests (Chest)"],
      context:
        "Opens and closes Bharatanatyam recitals—offering reverence to God, teacher, stage, and audience."
    },
    {
      id: "kapota",
      name: "Kapota",
      translation: "The Dove",
      category: "samyuta",
      svg: mudraSvgs.kapota,
      formation:
        "Join both hands at the wrists, outer edges, and fingertips while hollowing the center of the palms.",
      viniyoga: ["Humble Greeting", "Speaking to Elders", "Submission", "Gentle Bird"],
      context:
        "Expresses deep humility, respectful dialogue, and quiet devotion."
    },
    {
      id: "pushpaputa",
      name: "Pushpaputa",
      translation: "Basket of Flowers",
      category: "samyuta",
      svg: mudraSvgs.pushpaputa,
      formation:
        "Cup both Sarpa-shirsha (slightly hollowed Pataka) hands side by side along the little-finger edges.",
      viniyoga: ["Offering Flowers (Pushpanjali)", "Receiving Sacred Water", "Evening Lamps (Aarti)"],
      context:
        "Used when scattering flower petals onto the stage at the beginning of a recital."
    },
    {
      id: "matsya",
      name: "Matsya",
      translation: "The Fish",
      category: "samyuta",
      svg: mudraSvgs.matsya,
      formation:
        "Place one Pataka hand gently over the back of the other Pataka hand with both thumbs extended outward like fins.",
      viniyoga: ["Swimming Fish", "Matsya Avatar of Vishnu", "Rippling Water"],
      context:
        "The thumbs flutter gently to mimic fins gliding through clear temple ponds or oceans."
    },
    {
      id: "garuda",
      name: "Garuda",
      translation: "The Sacred Eagle",
      category: "samyuta",
      svg: mudraSvgs.garuda,
      formation:
        "Turn palms toward the body, interlock the thumbs firmly, and spread the remaining fingers wide like wings.",
      viniyoga: ["Garuda (Vehicle of Vishnu)", "Soaring Bird", "Swift Flight"],
      context:
        "A dynamic double-hand gesture where the fingers ripple gracefully like broad eagle wings."
    },
    {
      id: "nagabandha",
      name: "Nagabandha",
      translation: "Serpent Coil",
      category: "samyuta",
      svg: mudraSvgs.nagabandha,
      formation:
        "Cross the forearms at the wrists while holding Sarpashirsha (hooded cobra) hands facing inward or outward.",
      viniyoga: ["Twin Serpents", "Mystical Knot", "Shiva's Garland", "Atharva Mantras"],
      context:
        "Evokes sacred Naga imagery and temple stone carvings of intertwined serpents."
    }
  ];

  const mudraGrid = document.getElementById("mudraGrid");
  const mudraInspector = document.getElementById("mudraInspector");
  const mudraSearch = document.getElementById("mudraSearch");
  const filterBtns = Array.from(document.querySelectorAll("[data-mudra-filter]"));

  let activeFilter = "all";
  let searchQuery = "";
  let selectedMudraId = mudras[0].id;

  function renderMudraInspector(mudra) {
    if (!mudraInspector || !mudra) return;
    mudraInspector.innerHTML = `
      <div class="inspector-header">
        <div class="inspector-icon" aria-hidden="true">${mudra.svg}</div>
        <div>
          <span class="inspector-kicker">${
            mudra.category === "asamyuta" ? "Asamyuta Hasta · Single Hand" : "Samyuta Hasta · Double Hand"
          }</span>
          <h3 class="inspector-title">${mudra.name}</h3>
          <span class="inspector-trans">“${mudra.translation}”</span>
        </div>
      </div>

      <div class="inspector-block">
        <h4>Hand Formation</h4>
        <p>${mudra.formation}</p>
      </div>

      <div class="inspector-block">
        <h4>Traditional Viniyoga (Meanings)</h4>
        <div class="viniyoga-tags">
          ${mudra.viniyoga.map((item) => `<span class="viniyoga-tag">${item}</span>`).join("")}
        </div>
      </div>

      <div class="inspector-block">
        <h4>Stage Context</h4>
        <p>${mudra.context}</p>
      </div>
    `;
  }

  function renderMudras() {
    if (!mudraGrid) return;
    const q = searchQuery.trim().toLowerCase();

    const filtered = mudras.filter((m) => {
      const matchesCat = activeFilter === "all" || m.category === activeFilter;
      const matchesQuery =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.translation.toLowerCase().includes(q) ||
        m.viniyoga.some((v) => v.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });

    if (!filtered.length) {
      mudraGrid.innerHTML = `<p style="grid-column:1/-1;color:var(--ink-muted);">No mudras matched “${q}”. Try searching for <em>lotus</em>, <em>peacock</em>, or <em>crown</em>.</p>`;
      return;
    }

    if (!filtered.some((m) => m.id === selectedMudraId)) {
      selectedMudraId = filtered[0].id;
    }

    mudraGrid.innerHTML = filtered
      .map(
        (m) => `
        <button
          type="button"
          class="mudra-card ${m.id === selectedMudraId ? "active" : ""}"
          data-mudra-id="${m.id}"
        >
          <span class="mudra-svg-wrap" aria-hidden="true">${m.svg}</span>
          <h3>${m.name}</h3>
          <span class="mudra-card-sub">${m.translation}</span>
          <span class="mudra-type-badge">${m.category === "asamyuta" ? "Single" : "Double"}</span>
        </button>
      `
      )
      .join("");

    const activeMudra = filtered.find((m) => m.id === selectedMudraId) || filtered[0];
    renderMudraInspector(activeMudra);
  }

  if (mudraGrid) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.mudraFilter;
        filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
        renderMudras();
      });
    });

    if (mudraSearch) {
      mudraSearch.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        renderMudras();
      });
    }

    mudraGrid.addEventListener("click", (e) => {
      const card = e.target.closest("[data-mudra-id]");
      if (!card) return;
      selectedMudraId = card.dataset.mudraId;
      renderMudras();
    });

    renderMudras();
  }

  /* ------------------------------------------------------------------------
     4. Interactive Adi Tala Studio (Web Audio Synthesizer)
     ------------------------------------------------------------------------ */
  const solkattuPatterns = {
    adi: ["Ta", "Ka", "Dhi", "Mi", "Ta", "Ka", "Jho", "Nu"],
    tatta: ["Tai", "Ya", "Tai", "Hi", "Tai", "Ya", "Tai", "Hi"],
    korvai: ["Tha", "Dhi", "Gi", "Na", "Tom", "Tha", "Dhi", "Tom"]
  };

  const adiGestures = [
    { label: "Clap (Sam)", kind: "sam" },
    { label: "Pinky", kind: "finger" },
    { label: "Ring", kind: "finger" },
    { label: "Middle", kind: "finger" },
    { label: "Clap", kind: "clap" },
    { label: "Wave", kind: "wave" },
    { label: "Clap", kind: "clap" },
    { label: "Wave", kind: "wave" }
  ];

  const beatGrid = document.getElementById("beatGrid");
  const talaToggleBtn = document.getElementById("talaToggleBtn");
  const talaBtnIcon = document.getElementById("talaBtnIcon");
  const talaBtnText = document.getElementById("talaBtnText");
  const tempoBtns = Array.from(document.querySelectorAll("[data-bpm]"));
  const solkattuSelect = document.getElementById("solkattuSelect");

  let currentPatternKey = "adi";
  let currentBpm = 104;
  let currentBeatIndex = -1;
  let isPlaying = false;
  let timerId = null;
  let audioCtx = null;

  function ensureAudioContext() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume();
    }
  }

  function playWoodClick(kind) {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    if (kind === "sam") {
      // Resonant Thattukazhi + Sam accent
      osc.type = "triangle";
      osc.frequency.setValueAtTime(680, now);
      osc.frequency.exponentialRampToValueAtTime(260, now + 0.08);
      gain.gain.setValueAtTime(0.42, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    } else if (kind === "clap") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(540, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.07);
      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    } else if (kind === "wave") {
      // Airy lighter tap on upturned palm wave
      osc.type = "sine";
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(190, now + 0.06);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    } else {
      // Crisp finger count tick
      osc.type = "sine";
      osc.frequency.setValueAtTime(430, now);
      osc.frequency.exponentialRampToValueAtTime(240, now + 0.05);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
    }

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.13);
  }

  function renderBeatGrid() {
    if (!beatGrid) return;
    const syllables = solkattuPatterns[currentPatternKey] || solkattuPatterns.adi;
    beatGrid.innerHTML = adiGestures
      .map((g, idx) => {
        const isSam = idx === 0 ? "is-sam" : "";
        const isActive = idx === currentBeatIndex ? "active" : "";
        return `
          <div class="beat-cell ${isSam} ${isActive}" data-beat="${idx}">
            <span class="beat-num">Beat ${idx + 1}</span>
            <span class="beat-syllable">${syllables[idx]}</span>
            <span class="beat-gesture">${g.label}</span>
          </div>
        `;
      })
      .join("");
  }

  function stepTala() {
    currentBeatIndex = (currentBeatIndex + 1) % 8;
    const gesture = adiGestures[currentBeatIndex];
    playWoodClick(gesture.kind);
    const cells = beatGrid.querySelectorAll(".beat-cell");
    cells.forEach((cell, idx) => cell.classList.toggle("active", idx === currentBeatIndex));
  }

  function restartInterval() {
    if (timerId) clearInterval(timerId);
    const intervalMs = Math.round(60000 / currentBpm);
    timerId = setInterval(stepTala, intervalMs);
  }

  function stopTala() {
    isPlaying = false;
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
    currentBeatIndex = -1;
    if (talaBtnIcon) talaBtnIcon.textContent = "▶";
    if (talaBtnText) talaBtnText.textContent = "Play Tala";
    renderBeatGrid();
  }

  function startTala() {
    ensureAudioContext();
    isPlaying = true;
    currentBeatIndex = -1;
    if (talaBtnIcon) talaBtnIcon.textContent = "■";
    if (talaBtnText) talaBtnText.textContent = "Stop Tala";
    stepTala();
    restartInterval();
  }

  if (beatGrid && talaToggleBtn) {
    renderBeatGrid();

    talaToggleBtn.addEventListener("click", () => {
      if (isPlaying) {
        stopTala();
      } else {
        startTala();
      }
    });

    tempoBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        currentBpm = Number(btn.dataset.bpm) || 104;
        tempoBtns.forEach((b) => b.classList.toggle("active", b === btn));
        if (isPlaying) restartInterval();
      });
    });

    if (solkattuSelect) {
      solkattuSelect.addEventListener("change", (e) => {
        currentPatternKey = e.target.value;
        renderBeatGrid();
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. Margam 7-Stage Recital Explorer
     ------------------------------------------------------------------------ */
  const margamStages = [
    {
      num: 1,
      title: "Alarippu",
      role: "Invocatory Flowering",
      nrittaPct: 90,
      nrityaPct: 10,
      ragaTala: "Chanted Solkattu · Tisra / Chatushra / Misra Eka Tala",
      mood: "Serene Awakening & Devotion",
      description:
        "Meaning 'to bloom like a flower,' Alarippu warms the dancer's body systematically—beginning with eyes, neck, and shoulders before expanding into full Aramandi footwork as an offering to the deity and audience."
    },
    {
      num: 2,
      title: "Jatiswaram",
      role: "Pure Melodic Rhythm",
      nrittaPct: 95,
      nrityaPct: 5,
      ragaTala: "Swara passages in Ragas like Kalyani or Vasantha · Rupaka / Adi Tala",
      mood: "Vibrant, Sculptural & Joyful",
      description:
        "A dazzling showcase of pure Nritta without lyrics. The dancer weaves intricate Adavu sequences and rhythmic Korvais around flowing Carnatic swaras (musical notes)."
    },
    {
      num: 3,
      title: "Shabdam",
      role: "First Entrance of Abhinaya",
      nrittaPct: 45,
      nrityaPct: 55,
      ragaTala: "Ragamalika · Misra Chapu Tala (7-beat sway)",
      mood: "Poetic Reverence & Storytelling",
      description:
        "Introduces expressive storytelling for the first time in the recital. Short rhythmic interludes frame lyrical lines praising deities or heroic kings."
    },
    {
      num: 4,
      title: "Varnam",
      role: "Heart & Centerpiece of the Recital",
      nrittaPct: 50,
      nrityaPct: 50,
      ragaTala: "Major Raga (Bhairavi, Khamas, Shankarabharanam) · Adi Tala",
      mood: "Passionate Longing & Virtuoso Depth",
      description:
        "The longest and most demanding item (often 25–40 minutes). Alternating between fiery rhythmic Trikala Jatis and deeply layered emotional Sanchari improvisations, the Varnam tests a dancer's complete mastery."
    },
    {
      num: 5,
      title: "Padam & Javali",
      role: "Intimate Emotional Lyricism",
      nrittaPct: 10,
      nrityaPct: 90,
      ragaTala: "Slow evocative Ragas · Adi or Misra Chapu Tala",
      mood: "Deep Shringara, Karuna & Interior Nuance",
      description:
        "After the athletic intensity of the Varnam, the tempo slows into contemplative Abhinaya. Padams explore spiritual longing, while Javalis capture lighter, witty shades of human love."
    },
    {
      num: 6,
      title: "Kirtanam / Devarnama",
      role: "Devotional Narrative",
      nrittaPct: 25,
      nrityaPct: 75,
      ragaTala: "Bhakti compositions in Tamil, Sanskrit, or Kannada",
      mood: "Reverent Wonder & Bhakti",
      description:
        "Vivid storytelling drawn from Puranic epics and saint-poets—bringing sacred episodes like Shiva's cosmic dance or Krishna's childhood miracles alive."
    },
    {
      num: 7,
      title: "Tillana",
      role: "Exuberant Rhythmic Finale",
      nrittaPct: 90,
      nrityaPct: 10,
      ragaTala: "Brisk Ragas (Dhanashree, Kadanakutuhalam) · Adi / Rupaka Tala",
      mood: "Radiant Celebration & Closure",
      description:
        "Closing the Margam in high-energy symmetry, the Tillana pairs crisp rhythmic syllables (Dheem Ta Na Na) with sculptural temple freezes before ending in a final Mangalam blessing."
    }
  ];

  const margamStepsEl = document.getElementById("margamSteps");
  const margamDetailEl = document.getElementById("margamDetail");
  let activeMargamNum = 1;

  function renderMargam() {
    if (!margamStepsEl || !margamDetailEl) return;

    margamStepsEl.innerHTML = margamStages
      .map(
        (stage) => `
        <li>
          <button
            type="button"
            class="margam-step-btn ${stage.num === activeMargamNum ? "active" : ""}"
            data-margam="${stage.num}"
          >
            <span class="margam-index">${stage.num}</span>
            <span>
              <span class="margam-step-title">${stage.title}</span>
              <span class="margam-step-role">${stage.role}</span>
            </span>
          </button>
        </li>
      `
      )
      .join("");

    const current = margamStages.find((s) => s.num === activeMargamNum) || margamStages[0];
    margamDetailEl.innerHTML = `
      <p class="margam-detail-kicker">Stage ${current.num} of 7 · ${current.role}</p>
      <h3>${current.title}</h3>
      <p class="margam-detail-lead">${current.description}</p>

      <div class="margam-bars" aria-label="Balance of pure dance and expression">
        <div>
          <div class="bar-row-label">
            <span>Nritta (Pure Rhythm &amp; Geometry)</span>
            <span>${current.nrittaPct}%</span>
          </div>
          <div class="bar-track"><div class="bar-fill" style="width:${current.nrittaPct}%"></div></div>
        </div>
        <div>
          <div class="bar-row-label">
            <span>Nritya / Abhinaya (Expression &amp; Story)</span>
            <span>${current.nrityaPct}%</span>
          </div>
          <div class="bar-track"><div class="bar-fill" style="width:${current.nrityaPct}%"></div></div>
        </div>
      </div>

      <div class="margam-facts">
        <div class="margam-fact">
          <strong>Musical Framework</strong>
          <span>${current.ragaTala}</span>
        </div>
        <div class="margam-fact">
          <strong>Dominant Mood</strong>
          <span>${current.mood}</span>
        </div>
      </div>
    `;
  }

  if (margamStepsEl) {
    margamStepsEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-margam]");
      if (!btn) return;
      activeMargamNum = Number(btn.dataset.margam);
      renderMargam();
    });
    renderMargam();
  }
})();
