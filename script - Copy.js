const CAUSES_DATA = {
  air: {
    badge: "Atmosphere",
    title: "Air Pollution",
    summary:
      "Driven primarily by burning fossil fuels for electricity, heat, and transport, alongside industrial exhaust, wildfires, and agricultural ammonia.",
    pollutants: ["PM2.5 & PM10", "Nitrogen Oxides (NOx)", "Sulfur Dioxide (SO2)", "Ground-level Ozone"],
    drivers: [
      {
        heading: "Fossil Fuel Combustion",
        body: "Coal and gas power plants plus diesel/petrol engines emit fine soot (PM2.5) and acidic gases that travel hundreds of miles."
      },
      {
        heading: "Industrial Manufacturing",
        body: "Cement kilns, refineries, and chemical plants release volatile organic compounds (VOCs) and heavy-metal particulates."
      },
      {
        heading: "Indoor Cooking & Heating",
        body: "Solid fuels, poorly vented stoves, and synthetic solvents create concentrated indoor air pollution affecting billions daily."
      },
      {
        heading: "Agriculture & Waste Burning",
        body: "Fertilizer volatilization emits ammonia, while open burning of crop residue or trash releases toxic dioxins and black carbon."
      }
    ]
  },
  water: {
    badge: "Rivers, Lakes & Oceans",
    title: "Water Pollution",
    summary:
      "Occurs when untreated sewage, farm nutrient runoff, industrial chemicals, and stormwater wash into freshwater systems and coastal waters.",
    pollutants: ["Nitrates & Phosphates", "PFAS & Heavy Metals", "Pathogens", "Synthetic Microfibers"],
    drivers: [
      {
        heading: "Agricultural Runoff",
        body: "Excess nitrogen and phosphorus fertilizers wash off fields during rain, triggering toxic algal blooms and oxygen-starved dead zones."
      },
      {
        heading: "Untreated Wastewater",
        body: "Overloaded municipal sewers and unsewered settlements release bacteria, pharmaceuticals, and household detergents into rivers."
      },
      {
        heading: "Industrial & Mining Effluent",
        body: "Textile dyes, solvents, and mine drainage introduce persistent toxins like lead, mercury, and PFAS into aquifers."
      },
      {
        heading: "Urban Stormwater",
        body: "Rain sweeps motor oil, tire wear particles, pet waste, and road salts across paved streets straight into local creeks."
      }
    ]
  },
  soil: {
    badge: "Land & Food Systems",
    title: "Soil & Plastic Pollution",
    summary:
      "Caused by mismanaged single-use packaging, leaking landfills, overuse of persistent pesticides, and improperly discarded electronics.",
    pollutants: ["Macro & Microplastics", "Pesticide Residues", "E-Waste Heavy Metals", "Landfill Leachate"],
    drivers: [
      {
        heading: "Single-Use Packaging",
        body: "Disposable wrappers and bottles break into microplastics that alter soil structure and enter earthworms, crops, and livestock."
      },
      {
        heading: "Electronic Waste (E-Waste)",
        body: "Discarded batteries, phones, and appliances leach cadmium, lead, and brominated flame retardants when dumped unrecycled."
      },
      {
        heading: "Intensive Chemical Farming",
        body: "Over-application of synthetic pesticides and fungicides reduces beneficial soil microbes and contaminates shallow groundwater."
      },
      {
        heading: "Unlined Landfills & Spills",
        body: "Rain percolating through mixed garbage picks up dissolved toxins (leachate) that seep into surrounding farmland."
      }
    ]
  },
  noise: {
    badge: "Sensory & Ecological Stress",
    title: "Noise & Light Pollution",
    summary:
      "Often overlooked, excessive artificial sound and nighttime glare disrupt human sleep, cardiovascular health, and animal navigation.",
    pollutants: ["Traffic & Aviation Noise", "Shipping Sonar", "Unshielded LED Glare", "Blue-Rich Night Light"],
    drivers: [
      {
        heading: "Highways & Airports",
        body: "Chronic noise above 55 dB elevates stress hormones (cortisol), raises blood pressure, and disrupts children's learning."
      },
      {
        heading: "Commercial Shipping",
        body: "Underwater propeller and sonar noise drowns out whale and dolphin communication across entire ocean basins."
      },
      {
        heading: "Unshielded Street & Building Lights",
        body: "Upward-pointing glare creates skyglow that disorients migrating birds and draws nocturnal pollinators away from plants."
      },
      {
        heading: "Two-Stroke Yard & Gas Tools",
        body: "Leaf blowers and small gas engines combine deafening low-frequency noise with concentrated unburned hydrocarbon exhaust."
      }
    ]
  }
};

const IMPACTS_DATA = {
  health: {
    kicker: "Public Health Imperative",
    title: "Clean air and water are our first line of medicine",
    body:
      "Microscopic PM2.5 particles cross straight from the lungs into the bloodstream, increasing risks of stroke, heart disease, asthma, and cognitive decline. Meanwhile, heavy metals and microplastics contaminate drinking water and staple crops, disproportionately harming children and pregnant mothers.",
    metrics: [
      { label: "Preventable respiratory & cardiovascular burden", value: "High", width: "88%", green: false },
      { label: "Return on investment when air standards tighten", value: "30:1 benefit", width: "92%", green: true }
    ],
    takeaway:
      "When cities cut particulate pollution by even 20%, emergency asthma visits drop within months—showing how fast nature and human health recover once emissions fall."
  },
  ecosystems: {
    kicker: "Biodiversity & Food Security",
    title: "Healthy ecosystems collapse when toxins accumulate",
    body:
      "Pollutants don't vanish—they climb the food chain. Nutrient runoff creates marine dead zones where fish cannot breathe, pesticides decimate wild bees that pollinate a third of our food, and plastic debris entangles or starves seabirds, turtles, and marine mammals.",
    metrics: [
      { label: "Pollinator & insect decline linked to chemical pressure", value: "Severe", width: "82%", green: false },
      { label: "Recovery rate in protected & restored watersheds", value: "Strong", width: "84%", green: true }
    ],
    takeaway:
      "Protecting pollinators, wetlands, and soil microbes safeguards the living infrastructure that grows our food and filters our drinking water for free."
  },
  climate: {
    kicker: "Planetary Stability",
    title: "Stopping pollution slows climate extremes simultaneously",
    body:
      "Many traditional air pollutants—like black carbon soot, methane, and ground-level ozone—are also potent climate warmers. Burning fewer fossil fuels and halting open waste burning tackles both toxic smog today and dangerous heatwaves, droughts, and acidification tomorrow.",
    metrics: [
      { label: "Overlap between air pollution sources and climate emissions", value: "~75%+", width: "78%", green: false },
      { label: "Near-term cooling benefit of cutting soot & methane", value: "Rapid", width: "86%", green: true }
    ],
    takeaway:
      "Unlike long-lived CO2, cutting black carbon soot and methane cools the planet within decades while immediately clearing local skies."
  },
  economy: {
    kicker: "Shared Prosperity",
    title: "Pollution is far more expensive than prevention",
    body:
      "Globally, pollution drains trillions each year through medical bills, lost workdays, damaged fisheries, degraded crop yields, and corroded buildings. Those burdens fall hardest on low-income neighborhoods situated near highways, refineries, and dumps.",
    metrics: [
      { label: "Hidden healthcare & productivity cost of inaction", value: "Trillions/yr", width: "90%", green: false },
      { label: "Job growth potential in clean energy & circular repair", value: "Expanding", width: "85%", green: true }
    ],
    takeaway:
      "Prevention pays for itself: investing in clean transit, wastewater treatment, and non-toxic materials builds healthier, fairer, and more resilient communities."
  }
};

const QUIZ_QUESTIONS = [
  {
    question: "Which airborne pollutant is small enough to pass from the lungs directly into the bloodstream?",
    options: [
      "Coarse beach sand",
      "PM2.5 (fine particulate matter under 2.5 micrometers)",
      "Water vapor from clouds",
      "Pure nitrogen gas (N2)"
    ],
    correctIndex: 1,
    explanation:
      "PM2.5 particles are roughly 30 times thinner than a human hair, allowing them to bypass natural lung defenses and trigger heart and respiratory disease."
  },
  {
    question: "What happens when excess farm fertilizer washes into lakes and coastal waters?",
    options: [
      "Fish populations permanently double",
      "Algal blooms grow rapidly and consume dissolved oxygen, creating dead zones",
      "The water turns naturally sterile and safe to drink",
      "Ocean plastic immediately dissolves"
    ],
    correctIndex: 1,
    explanation:
      "Excess nitrogen and phosphorus trigger explosive algal blooms. When algae die and decompose, bacteria consume oxygen in the water, suffocating fish and shellfish."
  },
  {
    question: "Why is composting food scraps better for pollution control than throwing them in regular trash?",
    options: [
      "It turns food scraps into fossil fuels",
      "It prevents oxygen-starved landfill decomposition that releases methane and toxic leachate",
      "It removes all plastic from grocery stores automatically",
      "Landfills cannot hold organic matter"
    ],
    correctIndex: 1,
    explanation:
      "Buried under trash without oxygen, rotting food generates methane (a potent warming and ozone-precursor gas) and acidic leachate that can threaten groundwater."
  },
  {
    question: "Which combination creates the largest, lasting reduction in pollution?",
    options: [
      "Only sorting recyclables while keeping all fossil fuel use unchanged",
      "Waiting for technology 50 years from now",
      "Pairing individual daily choices with clean energy, transit, and strong producer rules",
      "Moving waste from cities into rural rivers"
    ],
    correctIndex: 2,
    explanation:
      "Personal habits cut immediate waste and signal demand, while clean energy, public transit, and producer-responsibility laws eliminate pollution at industrial scale."
  }
];

function initNavigation() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primary-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

function initCausesExplorer() {
  const tabs = document.querySelectorAll("[data-cause]");
  const badgeEl = document.getElementById("cause-badge");
  const titleEl = document.getElementById("cause-title");
  const summaryEl = document.getElementById("cause-summary");
  const pollutantsEl = document.getElementById("cause-pollutants");
  const driversEl = document.getElementById("cause-drivers");

  if (!tabs.length || !badgeEl || !titleEl || !summaryEl || !pollutantsEl || !driversEl) return;

  function renderCause(key) {
    const data = CAUSES_DATA[key];
    if (!data) return;

    badgeEl.textContent = data.badge;
    titleEl.textContent = data.title;
    summaryEl.textContent = data.summary;

    pollutantsEl.replaceChildren(
      ...data.pollutants.map((item) => {
        const span = document.createElement("span");
        span.className = "chip";
        span.textContent = item;
        return span;
      })
    );

    driversEl.replaceChildren(
      ...data.drivers.map((driver) => {
        const card = document.createElement("article");
        card.className = "detail-card";
        const heading = document.createElement("h4");
        heading.textContent = driver.heading;
        const body = document.createElement("p");
        body.textContent = driver.body;
        card.append(heading, body);
        return card;
      })
    );
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      renderCause(tab.dataset.cause);
    });
  });
}

function initImpactsExplorer() {
  const tabs = document.querySelectorAll("[data-impact]");
  const kickerEl = document.getElementById("impact-kicker");
  const titleEl = document.getElementById("impact-title");
  const bodyEl = document.getElementById("impact-body");
  const metricsEl = document.getElementById("impact-metrics");
  const takeawayEl = document.getElementById("impact-takeaway");

  if (!tabs.length || !kickerEl || !titleEl || !bodyEl || !metricsEl || !takeawayEl) return;

  function renderImpact(key) {
    const data = IMPACTS_DATA[key];
    if (!data) return;

    kickerEl.textContent = data.kicker;
    titleEl.textContent = data.title;
    bodyEl.textContent = data.body;
    takeawayEl.textContent = data.takeaway;

    metricsEl.replaceChildren(
      ...data.metrics.map((m) => {
        const box = document.createElement("div");
        box.className = "metric-box";

        const header = document.createElement("div");
        header.className = "metric-header";
        const label = document.createElement("span");
        label.textContent = m.label;
        const val = document.createElement("strong");
        val.textContent = m.value;
        header.append(label, val);

        const meter = document.createElement("div");
        meter.className = m.green ? "meter meter-green" : "meter";
        const fill = document.createElement("span");
        fill.style.width = m.width;
        meter.appendChild(fill);

        box.append(header, meter);
        return box;
      })
    );
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      renderImpact(tab.dataset.impact);
    });
  });
}

function initSolutionsFilter() {
  const filterBtns = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll(".solution-card");
  if (!filterBtns.length || !cards.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      cards.forEach((card) => {
        const match = category === "all" || card.dataset.category === category;
        card.classList.toggle("hidden-card", !match);
      });
    });
  });
}

function initPledgeTracker() {
  const checkboxes = Array.from(document.querySelectorAll('#pledge-list input[type="checkbox"]'));
  const co2El = document.getElementById("total-co2");
  const plasticEl = document.getElementById("total-plastic");
  const waterEl = document.getElementById("total-water");
  const countEl = document.getElementById("pledge-count");
  const barEl = document.getElementById("pledge-bar");
  const statusEl = document.getElementById("pledge-status");
  const selectAllBtn = document.getElementById("select-all-pledges");
  const resetBtn = document.getElementById("reset-pledges");

  if (!checkboxes.length) return;

  const STORAGE_KEY = "clearearth-pledge-indices";

  function saveState() {
    try {
      const selectedIndices = checkboxes
        .map((cb, idx) => (cb.checked ? idx : -1))
        .filter((idx) => idx !== -1);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(selectedIndices));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }

  function restoreState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const indices = JSON.parse(raw);
      if (Array.isArray(indices)) {
        indices.forEach((idx) => {
          if (checkboxes[idx]) checkboxes[idx].checked = true;
        });
      }
    } catch {
      // Ignore invalid saved state
    }
  }

  function updateSummary() {
    let co2 = 0;
    let plastic = 0;
    let water = 0;
    let count = 0;

    checkboxes.forEach((cb) => {
      if (cb.checked) {
        count += 1;
        co2 += Number(cb.dataset.co2 || 0);
        plastic += Number(cb.dataset.plastic || 0);
        water += Number(cb.dataset.water || 0);
      }
    });

    co2El.textContent = co2.toLocaleString();
    plasticEl.textContent = plastic.toLocaleString();
    waterEl.textContent = water.toLocaleString();
    countEl.textContent = `${count} / ${checkboxes.length} selected`;
    barEl.style.width = `${Math.round((count / checkboxes.length) * 100)}%`;

    if (count === 0) {
      statusEl.textContent = "Select actions on the left to calculate your personalized contribution.";
    } else if (count < checkboxes.length) {
      statusEl.textContent = `Great start! Your ${count} chosen habit${count > 1 ? "s" : ""} meaningfully cut everyday pollution.`;
    } else {
      statusEl.textContent = "Full starter plan active! Share these habits locally to multiply your impact.";
    }

    saveState();
  }

  checkboxes.forEach((cb) => cb.addEventListener("change", updateSummary));

  if (selectAllBtn) {
    selectAllBtn.addEventListener("click", () => {
      checkboxes.forEach((cb) => {
        cb.checked = true;
      });
      updateSummary();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      checkboxes.forEach((cb) => {
        cb.checked = false;
      });
      updateSummary();
    });
  }

  restoreState();
  updateSummary();
}

function initQuiz() {
  const progressEl = document.getElementById("quiz-progress");
  const scoreEl = document.getElementById("quiz-score");
  const questionEl = document.getElementById("quiz-question");
  const optionsEl = document.getElementById("quiz-options");
  const feedbackEl = document.getElementById("quiz-feedback");
  const explanationEl = document.getElementById("quiz-explanation");
  const nextBtn = document.getElementById("quiz-next");

  if (!progressEl || !questionEl || !optionsEl || !feedbackEl || !nextBtn) return;

  let currentIndex = 0;
  let score = 0;

  function renderQuestion() {
    const q = QUIZ_QUESTIONS[currentIndex];
    progressEl.textContent = `Question ${currentIndex + 1} of ${QUIZ_QUESTIONS.length}`;
    scoreEl.textContent = `Score: ${score}`;
    questionEl.textContent = q.question;
    feedbackEl.classList.add("hidden");
    nextBtn.textContent = currentIndex === QUIZ_QUESTIONS.length - 1 ? "See Final Score" : "Next Question";

    optionsEl.replaceChildren(
      ...q.options.map((optText, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-option";
        btn.textContent = optText;
        btn.addEventListener("click", () => handleAnswer(idx));
        return btn;
      })
    );
  }

  function handleAnswer(selectedIndex) {
    const q = QUIZ_QUESTIONS[currentIndex];
    const buttons = Array.from(optionsEl.querySelectorAll(".quiz-option"));

    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.correctIndex) {
        btn.classList.add("correct");
      } else if (idx === selectedIndex) {
        btn.classList.add("incorrect");
      }
    });

    if (selectedIndex === q.correctIndex) {
      score += 1;
      scoreEl.textContent = `Score: ${score}`;
      explanationEl.textContent = `Correct! ${q.explanation}`;
    } else {
      explanationEl.textContent = `Not quite. ${q.explanation}`;
    }

    feedbackEl.classList.remove("hidden");
  }

  function renderComplete() {
    progressEl.textContent = "Quiz Complete";
    scoreEl.textContent = `Final Score: ${score} / ${QUIZ_QUESTIONS.length}`;
    questionEl.textContent =
      score === QUIZ_QUESTIONS.length
        ? "Excellent work! You have a clear grasp of pollution causes, impacts, and solutions."
        : `You scored ${score} out of ${QUIZ_QUESTIONS.length}. Every action you take helps build cleaner air, water, and soil.`;
    optionsEl.replaceChildren();
    explanationEl.textContent = "Want to revisit the questions or try again?";
    nextBtn.textContent = "Restart Quiz";
    feedbackEl.classList.remove("hidden");
  }

  nextBtn.addEventListener("click", () => {
    if (currentIndex >= QUIZ_QUESTIONS.length) {
      currentIndex = 0;
      score = 0;
      renderQuestion();
      return;
    }

    currentIndex += 1;
    if (currentIndex < QUIZ_QUESTIONS.length) {
      renderQuestion();
    } else {
      renderComplete();
    }
  });

  renderQuestion();
}

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initCausesExplorer();
  initImpactsExplorer();
  initSolutionsFilter();
  initPledgeTracker();
  initQuiz();
});
