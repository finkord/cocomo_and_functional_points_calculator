document.addEventListener("DOMContentLoaded", () => {
  // --- DATA CONSTANTS ---
  const CONSTANTS = {
    COCOMO1: {
      basic: {
        organic: { a: 2.4, b: 1.05, c: 2.5, d: 0.38 },
        "semi-detached": { a: 3.0, b: 1.12, c: 2.5, d: 0.35 },
        embedded: { a: 3.6, b: 1.2, c: 2.5, d: 0.32 },
      },
      intermediate: {
        organic: { a: 2.4, b: 1.05, c: 2.5, d: 0.38 },
        "semi-detached": { a: 3.0, b: 1.12, c: 2.5, d: 0.35 },
        embedded: { a: 3.6, b: 1.2, c: 2.5, d: 0.32 },
      },
      costDrivers: {
        RELY: {
          name: "Необхідна надійність ПЗ",
          values: [0.75, 0.88, 1.0, 1.15, 1.4, null],
        },
        DATA: {
          name: "Розмір бази даних",
          values: [null, 0.94, 1.0, 1.08, 1.16, null],
        },
        CPLX: {
          name: "Складність продукту",
          values: [0.7, 0.85, 1.0, 1.15, 1.3, 1.65],
        },
        TIME: {
          name: "Обмеження часу виконання",
          values: [null, null, 1.0, 1.11, 1.3, 1.66],
        },
        STOR: {
          name: "Обмеження пам'яті",
          values: [null, null, 1.0, 1.06, 1.21, 1.56],
        },
        VIRT: {
          name: "Нестабільність вірт. машини",
          values: [null, 0.87, 1.0, 1.15, 1.3, null],
        },
        TURN: {
          name: "Час реакції комп'ютера",
          values: [null, 0.87, 1.0, 1.07, 1.15, null],
        },
        ACAP: {
          name: "Кваліфікація аналітиків",
          values: [1.46, 1.19, 1.0, 0.86, 0.71, null],
        },
        AEXP: {
          name: "Досвід розробки додатків",
          values: [1.29, 1.13, 1.0, 0.91, 0.82, null],
        },
        PCAP: {
          name: "Кваліфікація програмістів",
          values: [1.42, 1.17, 1.0, 0.86, 0.7, null],
        },
        VEXP: {
          name: "Досвід роботи з вірт. машиною",
          values: [1.21, 1.1, 1.0, 0.9, null, null],
        },
        LEXP: {
          name: "Досвід мов програмування",
          values: [1.14, 1.07, 1.0, 0.95, null, null],
        },
        MODP: {
          name: "Сучасні методології",
          values: [1.24, 1.1, 1.0, 0.91, 0.82, null],
        },
        TOOL: {
          name: "Використання інструментів",
          values: [1.24, 1.1, 1.0, 0.91, 0.83, null],
        },
        SCED: {
          name: "Необхідні терміни розробки",
          values: [1.23, 1.08, 1.0, 1.04, 1.1, null],
        },
      },
      ratings: [
        "Дуже низький",
        "Низький",
        "Номінальний",
        "Високий",
        "Дуже високий",
        "Критичний",
      ],
    },
    COCOMO2: {
      A: 3.0, // Corrected from 2.94 to 2.45 for Post Architecture
      B: 1.12, // Added constant B
      C: 2.5, // 3,0 1,12 2,5 0,35
      D: 0.35, // Added constant D
      ratings: [
        "Дуже низький",
        "Низький",
        "Номінальний",
        "Високий",
        "Дуже високий",
        "Надзвичайно високий",
      ],
      // NEW: Ratings for Early Design based on the image
      // ratingsEarlyDesign: [
      //   "Extra Low",
      //   "Very Low",
      //   "Low",
      //   "Nominal",
      //   "High",
      //   "Very High",
      //   "Extra High",
      // ],
      ratingsEarlyDesign: [
        "Екстра низький",
        "Дуже низький",
        "Низький",
        "Номінальний",
        "Високий",
        "Дуже високий",
        "Надзвичайно високий",
      ],
      scaleFactors: {
        PREC: {
          name: "Прецедентність",
          values: [6.2, 4.96, 3.72, 2.48, 1.24, 0.0],
        },
        FLEX: {
          name: "Гнучкість розробки",
          values: [5.07, 4.05, 3.04, 2.03, 1.01, 0.0],
        },
        RESL: {
          name: "Вирішення ризиків",
          values: [7.07, 5.65, 4.24, 2.83, 1.41, 0.0],
        },
        TEAM: {
          name: "Згуртованість команди",
          values: [5.48, 4.38, 3.29, 2.19, 1.1, 0.0],
        },
        PMAT: {
          name: "Зрілість процесів",
          values: [7.8, 6.24, 4.68, 3.12, 1.56, 0.0],
        },
      },
      // These are for Post-Architecture
      effortMultipliers: {
        ACAP: {
          name: "Кваліфікація аналітиків",
          values: [1.42, 1.19, 1.0, 0.85, 0.71, null],
        },
        AEXP: {
          name: "Досвід розробки додатків",
          values: [1.22, 1.1, 1.0, 0.88, 0.81, null],
        },
        PCAP: {
          name: "Кваліфікація програмістів",
          values: [1.34, 1.15, 1.0, 0.88, 0.76, null],
        },
        PCON: {
          name: "Безперервність персоналу",
          values: [1.29, 1.12, 1.0, 0.9, 0.81, null],
        },
        PEXP: {
          name: "Досвід роботи з платформою",
          values: [1.19, 1.09, 1.0, 0.91, 0.85, null],
        },
        LTEX: {
          name: "Досвід мов та інструментів",
          values: [1.2, 1.09, 1.0, 0.91, 0.84, null],
        },
        RELY: {
          name: "Необхідна надійність ПЗ",
          values: [0.84, 0.92, 1.0, 1.1, 1.26, null],
        },
        DATA: {
          name: "Розмір бази даних",
          values: [null, 0.9, 1.0, 1.14, 1.28, null],
        },
        CPLX: {
          name: "Складність продукту",
          values: [0.73, 0.87, 1.0, 1.17, 1.34, 1.74],
        },
        RUSE: {
          name: "Повторне використання",
          values: [null, 0.95, 1.0, 1.07, 1.15, 1.24],
        },
        DOCU: {
          name: "Документація",
          values: [0.81, 0.91, 1.0, 1.11, 1.23, null],
        },
        TIME: {
          name: "Обмеження часу",
          values: [null, null, 1.0, 1.11, 1.29, 1.63],
        },
        STOR: {
          name: "Обмеження пам'яті",
          values: [null, null, 1.0, 1.05, 1.17, 1.46],
        },
        PVOL: {
          name: "Нестабільність платформи",
          values: [null, 0.87, 1.0, 1.15, 1.3, null],
        },
        TOOL: {
          name: "Використання інструментів",
          values: [1.17, 1.09, 1.0, 0.9, 0.78, null],
        },
        SITE: {
          name: "Багатоточкова розробка",
          values: [1.22, 1.09, 1.0, 0.93, 0.86, 0.8],
        },
        SCED: {
          name: "Стиснення графіка",
          values: [1.43, 1.14, 1.0, 1.0, 1.0, null],
        },
      },
      // NEW: Data for Early Design from the image
      effortMultipliersEarlyDesign: {
        PERS: {
          name: "Кваліфікація персоналу (PERS)",
          values: [2.12, 1.62, 1.26, 1.0, 0.83, 0.63, 0.5],
        },
        PREX: {
          name: "Досвід персоналу (PREX)",
          values: [1.59, 1.33, 1.22, 1.0, 0.87, 0.74, 0.62],
        },
        RCPX: {
          name: "Складність продукту (RCPX)",
          values: [0.49, 0.6, 0.83, 1.0, 1.33, 1.91, 2.72],
        },
        RUSE: {
          name: "Повторне використання (RUSE)",
          values: [null, null, 0.95, 1.0, 1.07, 1.15, 1.24],
        },
        PDIF: {
          name: "Складність платформи (PDIF)",
          values: [null, null, 0.87, 1.0, 1.29, 1.81, 2.61],
        },
        FCIL: {
          name: "Обладнання (FCIL)",
          values: [1.43, 1.3, 1.1, 1.0, 0.87, 0.73, 0.62],
        },
        SCED: {
          name: "Стиснення графіка (SCED)",
          values: [null, 1.43, 1.14, 1.0, 1.0, null, null],
        },
      },
    },
  };

  // --- DOM Elements ---
  const mainTitle = document.getElementById("main-title");
  const klocInput = document.getElementById("kloc");
  const kloc2Input = document.getElementById("kloc2");
  const projectTypeSelector = document.getElementById("project-type-selector");

  const cocomo1ModelBtn = document.getElementById("cocomo1-model-btn");
  const cocomo2ModelBtn = document.getElementById("cocomo2-model-btn");
  const cocomo1Section = document.getElementById("cocomo1-section");
  const cocomo2Section = document.getElementById("cocomo2-section");

  const basicTab = document.getElementById("basic-tab");
  const intermediateTab = document.getElementById("intermediate-tab");
  const intermediateSection = document.getElementById("intermediate-section");
  const costDriversGrid = document.getElementById("cost-drivers-grid");

  // COCOMO 2 Elements
  const scaleFactorsGrid = document.getElementById("scale-factors-grid");
  const earlyDesignTab = document.getElementById("early-design-tab");
  const postArchitectureTab = document.getElementById("post-architecture-tab");
  const earlyDesignSection = document.getElementById("early-design-section");
  const postArchitectureSection = document.getElementById(
    "post-architecture-section"
  );
  const effortMultipliersGrid = document.getElementById(
    "effort-multipliers-grid"
  );
  const earlyDesignMultipliersGrid = document.getElementById(
    "early-design-multipliers-grid"
  );

  const effortResult = document.getElementById("effort-result");
  const timeResult = document.getElementById("time-result");
  const staffResult = document.getElementById("staff-result");
  const eafLabel = document.getElementById("eaf-label");
  const eafResult = document.getElementById("eaf-result");
  const eafResultCard = document.getElementById("eaf-result-card");
  const themeToggle = document.getElementById("theme-toggle");
  const htmlEl = document.documentElement;

  // --- State ---
  let currentModel = "cocomo1";
  let c1Mode = "basic";
  let c2Mode = "post-architecture"; // NEW: State for COCOMO 2 sub-model

  // --- Dynamic UI Creation ---
  function createSelectInputs(gridElement, drivers, ratings, modelSuffix) {
    gridElement.innerHTML = "";
    for (const key in drivers) {
      const driver = drivers[key];
      const container = document.createElement("div");
      container.className = "field-container";

      const select = document.createElement("select");
      select.id = `${key}-${modelSuffix}`; // Use dynamic suffix
      select.className = "field-select";

      ratings.forEach((rating, index) => {
        const option = document.createElement("option");
        option.value = index;
        option.textContent = rating;

        if (driver.values[index] === null) {
          option.disabled = true;
        }

        if (rating === "Номінальний" || rating === "Nominal") {
          option.selected = true;
        }
        select.appendChild(option);
      });

      const label = document.createElement("label");
      label.htmlFor = select.id;
      label.className = "field-label";
      label.textContent = driver.name;

      container.appendChild(select);
      container.appendChild(label);
      gridElement.appendChild(container);

      select.addEventListener("input", calculate);
    }
  }

  // --- Calculation Logic ---
  function calculate() {
    if (currentModel === "cocomo1") {
      calculateCocomo1();
    } else {
      calculateCocomo2();
    }
  }

  function calculateCocomo1() {
    const kloc = parseFloat(klocInput.value);
    const projectType = document.querySelector(
      'input[name="projectType"]:checked'
    ).value;

    if (isNaN(kloc) || kloc <= 0) {
      resetResults();
      return;
    }

    let effort, time, staff;
    let eaf = 1;

    const modelData = CONSTANTS.COCOMO1[c1Mode][projectType];

    if (c1Mode === "intermediate") {
      for (const key in CONSTANTS.COCOMO1.costDrivers) {
        const select = document.getElementById(`${key}-c1`);
        const ratingIndex = parseInt(select.value);
        const multiplierValue =
          CONSTANTS.COCOMO1.costDrivers[key].values[ratingIndex];
        if (multiplierValue !== null) {
          eaf *= multiplierValue;
        }
      }
    }

    effort =
      modelData.a *
      Math.pow(kloc, modelData.b) *
      (c1Mode === "intermediate" ? eaf : 1);
    time = modelData.c * Math.pow(effort, modelData.d);
    staff = effort / time;

    displayResults({ effort, time, staff, factor: eaf });
  }

  function calculateCocomo2() {
    const kloc = parseFloat(kloc2Input.value);
    if (isNaN(kloc) || kloc <= 0) {
      resetResults();
      return;
    }

    let sumSF = 0;
    for (const key in CONSTANTS.COCOMO2.scaleFactors) {
      const select = document.getElementById(`${key}-c2`);
      const ratingIndex = parseInt(select.value);
      sumSF += CONSTANTS.COCOMO2.scaleFactors[key].values[ratingIndex];
    }

    let em = 1;
    let scedMultiplier = 1;

    // UPDATED: Conditional EM calculation
    if (c2Mode === "post-architecture") {
      for (const key in CONSTANTS.COCOMO2.effortMultipliers) {
        const select = document.getElementById(`${key}-c2`);
        const ratingIndex = parseInt(select.value);
        const multiplierValue =
          CONSTANTS.COCOMO2.effortMultipliers[key].values[ratingIndex];

        if (multiplierValue !== null) {
          // Bug fix: check for null
          em *= multiplierValue;
          if (key === "SCED") {
            scedMultiplier = multiplierValue;
          }
        }
      }
    } else {
      // c2Mode === "early-design"
      for (const key in CONSTANTS.COCOMO2.effortMultipliersEarlyDesign) {
        const select = document.getElementById(`${key}-c2-ed`); // Use new ID suffix
        const ratingIndex = parseInt(select.value);
        const multiplierValue =
          CONSTANTS.COCOMO2.effortMultipliersEarlyDesign[key].values[
            ratingIndex
          ];

        if (multiplierValue !== null) {
          // Bug fix: check for null
          em *= multiplierValue;
          if (key === "SCED") {
            scedMultiplier = multiplierValue;
          }
        }
      }
    }

    // Corrected formulas based on the provided PDF
    const E = CONSTANTS.COCOMO2.B + 0.01 * sumSF;
    const effort = CONSTANTS.COCOMO2.A * Math.pow(kloc, E) * em;

    const pm_ns = effort / scedMultiplier; // Effort without SCED

    const F = CONSTANTS.COCOMO2.D + 0.2 * (E - CONSTANTS.COCOMO2.B);
    const time = scedMultiplier * CONSTANTS.COCOMO2.C * Math.pow(pm_ns, F);

    const staff = effort / time;

    displayResults({ effort, time, staff, factor: em });
  }

  // --- UI Update Functions ---
  function displayResults({ effort, time, staff, factor }) {
    effortResult.textContent = effort.toFixed(2);
    timeResult.textContent = time.toFixed(2);
    staffResult.textContent = staff.toFixed(2);
    eafResult.textContent = factor.toFixed(3);
  }

  function resetResults() {
    effortResult.textContent = "-";
    timeResult.textContent = "-";
    staffResult.textContent = "-";
    eafResult.textContent = "-";
  }

  function updateUI() {
    if (currentModel === "cocomo1") {
      mainTitle.textContent = "COCOMO 1";
      cocomo1ModelBtn.classList.add("active");
      cocomo2ModelBtn.classList.remove("active");
      cocomo1Section.classList.remove("hidden");
      cocomo2Section.classList.add("hidden");
      eafLabel.textContent = "EAF";

      if (c1Mode === "basic") {
        basicTab.classList.add("active");
        intermediateTab.classList.remove("active");
        intermediateSection.classList.add("hidden");
        eafResultCard.classList.add("hidden");
      } else {
        intermediateTab.classList.add("active");
        basicTab.classList.remove("active");
        intermediateSection.classList.remove("hidden");
        eafResultCard.classList.remove("hidden");
      }
    } else {
      // cocomo2
      mainTitle.textContent = "COCOMO 2";
      cocomo2ModelBtn.classList.add("active");
      cocomo1ModelBtn.classList.remove("active");
      cocomo2Section.classList.remove("hidden");
      cocomo1Section.classList.add("hidden");
      eafLabel.textContent = "EM";
      eafResultCard.classList.remove("hidden");

      // NEW: Toggle COCOMO 2 sub-models
      if (c2Mode === "post-architecture") {
        postArchitectureTab.classList.add("active");
        earlyDesignTab.classList.remove("active");
        postArchitectureSection.classList.remove("hidden");
        earlyDesignSection.classList.add("hidden");
      } else {
        // early-design
        earlyDesignTab.classList.add("active");
        postArchitectureTab.classList.remove("active");
        earlyDesignSection.classList.remove("hidden");
        postArchitectureSection.classList.add("hidden");
      }
    }
    calculate();
  }

  // --- Theme Switcher ---
  function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }
  function toggleTheme() {
    const newTheme =
      htmlEl.getAttribute("data-theme") === "light" ? "dark" : "light";
    applyTheme(newTheme);
  }

  // --- Event Listeners ---
  klocInput.addEventListener("input", calculate);
  kloc2Input.addEventListener("input", calculate);

  projectTypeSelector.addEventListener("change", (e) => {
    if (e.target.name === "projectType") {
      projectTypeSelector
        .querySelectorAll("label")
        .forEach((lbl) => lbl.classList.remove("active"));
      e.target.parentElement.classList.add("active");
      calculate();
    }
  });

  cocomo1ModelBtn.addEventListener("click", () => {
    currentModel = "cocomo1";
    updateUI();
  });
  cocomo2ModelBtn.addEventListener("click", () => {
    currentModel = "cocomo2";
    updateUI();
  });

  basicTab.addEventListener("click", () => {
    c1Mode = "basic";
    updateUI();
  });
  intermediateTab.addEventListener("click", () => {
    c1Mode = "intermediate";
    updateUI();
  });

  // NEW: Listeners for COCOMO 2 sub-models
  earlyDesignTab.addEventListener("click", () => {
    c2Mode = "early-design";
    updateUI();
  });
  postArchitectureTab.addEventListener("click", () => {
    c2Mode = "post-architecture";
    updateUI();
  });

  themeToggle.addEventListener("click", toggleTheme);

  // --- Initialization ---
  function initialize() {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    if (savedTheme) applyTheme(savedTheme);
    else if (prefersDark) applyTheme("dark");

    // COCOMO 1
    createSelectInputs(
      costDriversGrid,
      CONSTANTS.COCOMO1.costDrivers,
      CONSTANTS.COCOMO1.ratings,
      "c1"
    );

    // COCOMO 2 - Scale Factors (Common)
    createSelectInputs(
      scaleFactorsGrid,
      CONSTANTS.COCOMO2.scaleFactors,
      CONSTANTS.COCOMO2.ratings,
      "c2"
    );

    // COCOMO 2 - Post-Architecture EMs
    // I also re-ordered the Effort Multipliers to match the PDF table for consistency.
    const orderedEffortMultipliers = {
      ACAP: CONSTANTS.COCOMO2.effortMultipliers.ACAP,
      AEXP: CONSTANTS.COCOMO2.effortMultipliers.AEXP,
      PCAP: CONSTANTS.COCOMO2.effortMultipliers.PCAP,
      PCON: CONSTANTS.COCOMO2.effortMultipliers.PCON,
      PEXP: CONSTANTS.COCOMO2.effortMultipliers.PEXP,
      LTEX: CONSTANTS.COCOMO2.effortMultipliers.LTEX,
      RELY: CONSTANTS.COCOMO2.effortMultipliers.RELY,
      DATA: CONSTANTS.COCOMO2.effortMultipliers.DATA,
      CPLX: CONSTANTS.COCOMO2.effortMultipliers.CPLX,
      RUSE: CONSTANTS.COCOMO2.effortMultipliers.RUSE,
      DOCU: CONSTANTS.COCOMO2.effortMultipliers.DOCU,
      TIME: CONSTANTS.COCOMO2.effortMultipliers.TIME,
      STOR: CONSTANTS.COCOMO2.effortMultipliers.STOR,
      PVOL: CONSTANTS.COCOMO2.effortMultipliers.PVOL,
      TOOL: CONSTANTS.COCOMO2.effortMultipliers.TOOL,
      SITE: CONSTANTS.COCOMO2.effortMultipliers.SITE,
      SCED: CONSTANTS.COCOMO2.effortMultipliers.SCED,
    };
    createSelectInputs(
      effortMultipliersGrid,
      orderedEffortMultipliers,
      CONSTANTS.COCOMO2.ratings,
      "c2"
    );

    // NEW: COCOMO 2 - Early Design EMs
    createSelectInputs(
      earlyDesignMultipliersGrid,
      CONSTANTS.COCOMO2.effortMultipliersEarlyDesign,
      CONSTANTS.COCOMO2.ratingsEarlyDesign,
      "c2-ed" // New suffix to avoid ID conflicts
    );

    updateUI();
  }

  initialize();
});
