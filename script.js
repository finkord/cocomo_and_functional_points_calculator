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
      A: 2.94,
      B: 0.91,
      C: 3.67,
      D: 0.28,
      ratings: [
        "Дуже низький",
        "Низький",
        "Номінальний",
        "Високий",
        "Дуже високий",
        "Надзвичайно високий",
      ],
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
    // --- NEW: FUNCTION POINT CONSTANTS ---
    FP: {
      WEIGHTS: {
        ei: [3, 4, 6], // Вводи (простий, середній, складний)
        eo: [4, 5, 7], // Виводи
        eq: [3, 4, 6], // Запити
        ilf: [7, 10, 15], // Внутрішні файли
        eif: [5, 7, 10], // Зовнішні файли
      },
      ENVIRONMENT_FACTORS: {
        F1: { name: "Канали передачі даних" },
        F2: { name: "Розподілені обчислення" },
        F3: { name: "Вимоги до продуктивності" },
        F4: { name: "Конфігурація з обмеженням" },
        F5: { name: "Частота транзакцій" },
        F6: { name: "Інтерактивний запит і/або запис" },
        F7: { name: "Ефект. для кінцевого користувача" }, // "Ефективність для кінцевого користувача"
        F8: { name: "Інтерактивне оновлення" },
        F9: { name: "Складна обробка" },
        F10: { name: "Повторне використання" },
        F11: { name: "Спрощення перетворення/установки" },
        F12: { name: "Спрощення операції" },
        F13: { name: "Використання на декількох вузлах" },
        F14: { name: "Потенціал зміни функції" },
      },
      RATINGS: [
        "0 - Немає",
        "1 - Випадковий",
        "2 - Незначний",
        "3 - Середній",
        "4 - Значний",
        "5 - Основний",
      ],
      LOC_PER_FP: {
        // Data from Appendix A
        "dos-batch": 128,
        basic: 107,
        pl1: 80,
        csharp: 58,
        lisp: 56,
        java: 55,
        javascript: 54,
        cpp: 53,
        vb: 50,
        "db-lang": 40,
        access: 38,
        vbscript: 38,
        "decision-support": 35,
        foxpro: 34,
        delphi: 29,
        "std-oo": 29,
        vbnet: 28,
        "std-4gl": 20,
        html: 15,
        sql: 13,
        "sql-forms": 11,
        excel: 6,
      },
    },
  };

  // --- DOM Elements ---
  const mainTitle = document.getElementById("main-title");
  const klocInput = document.getElementById("kloc");
  const kloc2Input = document.getElementById("kloc2");
  const projectTypeSelector = document.getElementById("project-type-selector");

  // Model Buttons
  const fpModelBtn = document.getElementById("fp-model-btn"); // NEW
  const cocomo1ModelBtn = document.getElementById("cocomo1-model-btn");
  const cocomo2ModelBtn = document.getElementById("cocomo2-model-btn");

  // Model Sections
  const fpSection = document.getElementById("fp-section"); // NEW
  const cocomo1Section = document.getElementById("cocomo1-section");
  const cocomo2Section = document.getElementById("cocomo2-section");

  // COCOMO 1 Elements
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

  // --- NEW: Function Point Elements ---
  const ufpInputs = document.querySelectorAll(".fp-input");
  const languageSelect = document.getElementById("language-select");
  const environmentFactorsGrid = document.getElementById(
    "environment-factors-grid"
  );

  // --- Result Elements ---
  const effortResult = document.getElementById("effort-result");
  const timeResult = document.getElementById("time-result");
  const staffResult = document.getElementById("staff-result");
  const eafLabel = document.getElementById("eaf-label");
  const eafResult = document.getElementById("eaf-result");
  const eafResultCard = document.getElementById("eaf-result-card");

  // NEW: FP Result Elements
  const ufpResultCard = document.getElementById("ufp-result-card");
  const cafResultCard = document.getElementById("caf-result-card");
  const afpResultCard = document.getElementById("afp-result-card");
  const klocResultCard = document.getElementById("kloc-result-card");
  const ufpResult = document.getElementById("ufp-result");
  const cafResult = document.getElementById("caf-result");
  const afpResult = document.getElementById("afp-result");
  const klocResult = document.getElementById("kloc-result");

  // Other
  const themeToggle = document.getElementById("theme-toggle");
  const htmlEl = document.documentElement;

  // --- State ---
  let currentModel = "cocomo1"; // Default model
  let c1Mode = "basic";
  let c2Mode = "post-architecture";

  // --- Dynamic UI Creation ---
  function createSelectInputs(gridElement, drivers, ratings, modelSuffix) {
    gridElement.innerHTML = "";
    for (const key in drivers) {
      const driver = drivers[key];
      const container = document.createElement("div");
      container.className = "field-container";

      const select = document.createElement("select");
      select.id = `${key}-${modelSuffix}`;
      select.className = "field-select";

      ratings.forEach((rating, index) => {
        const option = document.createElement("option");
        option.value = index;
        option.textContent = rating;

        // Handle 'null' values for COCOMO drivers
        if (driver.values && driver.values[index] === null) {
          option.disabled = true;
        }

        // Set default "Nominal" for COCOMO, "0" for FP
        const defaultRating =
          modelSuffix === "fp" ? "0 - Немає" : "Номінальний";
        if (rating === defaultRating) {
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

  // --- NEW: Populate Language Select ---
  function populateLanguageSelect() {
    const languages = CONSTANTS.FP.LOC_PER_FP;
    // Sort languages by name for better UX
    const sortedKeys = Object.keys(languages).sort((a, b) =>
      a.localeCompare(b)
    );

    // Add a placeholder
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Оберіть мову...";
    placeholder.disabled = true;
    languageSelect.appendChild(placeholder);

    // Add C++ and C# as top options
    const priorityLangs = ["cpp", "csharp", "java", "javascript"];
    priorityLangs.forEach((key) => {
      const option = document.createElement("option");
      option.value = key;
      option.textContent = `${key} (${languages[key]} LOC/FP)`;
      languageSelect.appendChild(option);
    });

    // Add remaining languages
    for (const key of sortedKeys) {
      if (priorityLangs.includes(key)) continue; // Skip already added
      const option = document.createElement("option");
      option.value = key;
      option.textContent = `${key} (${languages[key]} LOC/FP)`;
      languageSelect.appendChild(option);
    }

    // Set default selection
    languageSelect.value = "cpp";
  }

  // --- Calculation Logic ---
  function calculate() {
    if (currentModel === "cocomo1") {
      calculateCocomo1();
    } else if (currentModel === "cocomo2") {
      calculateCocomo2();
    } else if (currentModel === "fp") {
      calculateFP();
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

    if (c2Mode === "post-architecture") {
      for (const key in CONSTANTS.COCOMO2.effortMultipliers) {
        const select = document.getElementById(`${key}-c2`);
        const ratingIndex = parseInt(select.value);
        const multiplierValue =
          CONSTANTS.COCOMO2.effortMultipliers[key].values[ratingIndex];

        if (multiplierValue !== null) {
          em *= multiplierValue;
          if (key === "SCED") scedMultiplier = multiplierValue;
        }
      }
    } else {
      for (const key in CONSTANTS.COCOMO2.effortMultipliersEarlyDesign) {
        const select = document.getElementById(`${key}-c2-ed`);
        const ratingIndex = parseInt(select.value);
        const multiplierValue =
          CONSTANTS.COCOMO2.effortMultipliersEarlyDesign[key].values[
            ratingIndex
          ];
        if (multiplierValue !== null) {
          em *= multiplierValue;
          if (key === "SCED") scedMultiplier = multiplierValue;
        }
      }
    }

    const E = CONSTANTS.COCOMO2.B + 0.01 * sumSF;
    const effort = CONSTANTS.COCOMO2.A * Math.pow(kloc, E) * em;
    const pm_ns = effort / scedMultiplier;
    const F = CONSTANTS.COCOMO2.D + 0.2 * (E - CONSTANTS.COCOMO2.B);
    const time = scedMultiplier * CONSTANTS.COCOMO2.C * Math.pow(pm_ns, F);
    const staff = effort / time;

    displayResults({ effort, time, staff, factor: em });
  }

  // --- NEW: Calculate Function Point ---
  function calculateFP() {
    let ufp = 0;
    const weights = CONSTANTS.FP.WEIGHTS;
    const getVal = (id) => parseFloat(document.getElementById(id).value) || 0;

    // Step 1 & 2: Calculate UFP
    ufp += getVal("fp-input-ei-s") * weights.ei[0];
    ufp += getVal("fp-input-ei-m") * weights.ei[1];
    ufp += getVal("fp-input-ei-c") * weights.ei[2];

    ufp += getVal("fp-input-eo-s") * weights.eo[0];
    ufp += getVal("fp-input-eo-m") * weights.eo[1];
    ufp += getVal("fp-input-eo-c") * weights.eo[2];

    ufp += getVal("fp-input-eq-s") * weights.eq[0];
    ufp += getVal("fp-input-eq-m") * weights.eq[1];
    ufp += getVal("fp-input-eq-c") * weights.eq[2];

    ufp += getVal("fp-input-ilf-s") * weights.ilf[0];
    ufp += getVal("fp-input-ilf-m") * weights.ilf[1];
    ufp += getVal("fp-input-ilf-c") * weights.ilf[2];

    ufp += getVal("fp-input-eif-s") * weights.eif[0];
    ufp += getVal("fp-input-eif-m") * weights.eif[1];
    ufp += getVal("fp-input-eif-c") * weights.eif[2];

    // Step 3: Calculate N (Sum of Environment Factors)
    let n = 0;
    for (const key in CONSTANTS.FP.ENVIRONMENT_FACTORS) {
      const select = document.getElementById(`${key}-fp`);
      n += parseInt(select.value);
    }

    // Step 4: Calculate CAF
    const caf = 0.65 + 0.01 * n;

    // Step 5: Calculate AFP
    const afp = ufp * caf;

    // Step 6: Convert to LOC
    const langKey = languageSelect.value;
    const locPerFp = CONSTANTS.FP.LOC_PER_FP[langKey] || 0;
    const totalLOC = afp * locPerFp;
    const totalKLOC = totalLOC / 1000;

    // --- Step 7: Calculate COCOMO 1 (Basic) based on FP results ---
    // This uses the formulas from the PDF (T=a*P^b and F=2.5*T^k)
    // which match the COCOMO 1 Basic model.

    // Get project type from the COCOMO 1 tab (it's always available)
    const projectType = document.querySelector(
      'input[name="projectType"]:checked'
    ).value;
    const modelData = CONSTANTS.COCOMO1.basic[projectType];

    let effort = 0,
      time = 0,
      staff = 0;

    if (totalKLOC > 0) {
      effort = modelData.a * Math.pow(totalKLOC, modelData.b);
      time = modelData.c * Math.pow(effort, modelData.d);
      staff = effort / time;
    }

    // Display FP-specific results
    ufpResult.textContent = ufp.toFixed(0);
    cafResult.textContent = caf.toFixed(3);
    afpResult.textContent = afp.toFixed(2);
    klocResult.textContent = totalKLOC.toFixed(2);
    klocInput.value = totalKLOC.toFixed(2); // <-- Синхронізує поле COCOMO 1
    kloc2Input.value = totalKLOC.toFixed(2); // <-- Синхронізує поле COCOMO

    // Display final COCOMO results
    // We pass 'factor: null' because EAF is not used in this specific calculation
    displayResults({ effort, time, staff, factor: null });
  }

  // --- UI Update Functions ---
  function displayResults({ effort, time, staff, factor }) {
    effortResult.textContent = effort > 0 ? effort.toFixed(2) : "-";
    timeResult.textContent = time > 0 ? time.toFixed(2) : "-";
    staffResult.textContent = staff > 0 ? staff.toFixed(2) : "-";

    // Only update EAF/EM card if factor is provided
    if (factor !== null) {
      eafResult.textContent = factor.toFixed(3);
    }
  }

  function resetResults() {
    effortResult.textContent = "-";
    timeResult.textContent = "-";
    staffResult.textContent = "-";
    eafResult.textContent = "-";

    // NEW: Reset FP results
    ufpResult.textContent = "-";
    cafResult.textContent = "-";
    afpResult.textContent = "-";
    klocResult.textContent = "-";
  }

  function updateUI() {
    // Hide all FP-specific result cards by default
    ufpResultCard.classList.add("hidden");
    cafResultCard.classList.add("hidden");
    afpResultCard.classList.add("hidden");
    klocResultCard.classList.add("hidden");

    if (currentModel === "cocomo1") {
      mainTitle.textContent = "COCOMO 1";
      cocomo1ModelBtn.classList.add("active");
      cocomo2ModelBtn.classList.remove("active");
      fpModelBtn.classList.remove("active");

      cocomo1Section.classList.remove("hidden");
      cocomo2Section.classList.add("hidden");
      fpSection.classList.add("hidden");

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
    } else if (currentModel === "cocomo2") {
      mainTitle.textContent = "COCOMO 2";
      cocomo2ModelBtn.classList.add("active");
      cocomo1ModelBtn.classList.remove("active");
      fpModelBtn.classList.remove("active");

      cocomo2Section.classList.remove("hidden");
      cocomo1Section.classList.add("hidden");
      fpSection.classList.add("hidden");

      eafLabel.textContent = "EM";
      eafResultCard.classList.remove("hidden");

      if (c2Mode === "post-architecture") {
        postArchitectureTab.classList.add("active");
        earlyDesignTab.classList.remove("active");
        postArchitectureSection.classList.remove("hidden");
        earlyDesignSection.classList.add("hidden");
      } else {
        earlyDesignTab.classList.add("active");
        postArchitectureTab.classList.remove("active");
        earlyDesignSection.classList.remove("hidden");
        postArchitectureSection.classList.add("hidden");
      }
    } else {
      // currentModel === "fp"
      mainTitle.textContent = "Function Point";
      fpModelBtn.classList.add("active");
      cocomo1ModelBtn.classList.remove("active");
      cocomo2ModelBtn.classList.remove("active");

      fpSection.classList.remove("hidden");
      cocomo1Section.classList.add("hidden");
      cocomo2Section.classList.add("hidden");

      // Show all FP result cards
      ufpResultCard.classList.remove("hidden");
      cafResultCard.classList.remove("hidden");
      afpResultCard.classList.remove("hidden");
      klocResultCard.classList.remove("hidden");

      // Hide the EAF card
      eafResultCard.classList.add("hidden");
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

  // Model switching
  fpModelBtn.addEventListener("click", () => {
    currentModel = "fp";
    updateUI();
  });
  cocomo1ModelBtn.addEventListener("click", () => {
    currentModel = "cocomo1";
    updateUI();
  });
  cocomo2ModelBtn.addEventListener("click", () => {
    currentModel = "cocomo2";
    updateUI();
  });

  // COCOMO 1 tabs
  basicTab.addEventListener("click", () => {
    c1Mode = "basic";
    updateUI();
  });
  intermediateTab.addEventListener("click", () => {
    c1Mode = "intermediate";
    updateUI();
  });

  // COCOMO 2 tabs
  earlyDesignTab.addEventListener("click", () => {
    c2Mode = "early-design";
    updateUI();
  });
  postArchitectureTab.addEventListener("click", () => {
    c2Mode = "post-architecture";
    updateUI();
  });

  // --- NEW: FP Listeners ---
  ufpInputs.forEach((input) => input.addEventListener("input", calculate));
  languageSelect.addEventListener("input", calculate);

  // Theme
  themeToggle.addEventListener("click", toggleTheme);

  // --- Initialization ---
  function initialize() {
    // Theme
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    if (savedTheme) applyTheme(savedTheme);
    else if (prefersDark) applyTheme("dark");

    // --- Populate COCOMO 1 ---
    createSelectInputs(
      costDriversGrid,
      CONSTANTS.COCOMO1.costDrivers,
      CONSTANTS.COCOMO1.ratings,
      "c1"
    );

    // --- Populate COCOMO 2 ---
    createSelectInputs(
      scaleFactorsGrid,
      CONSTANTS.COCOMO2.scaleFactors,
      CONSTANTS.COCOMO2.ratings,
      "c2"
    );

    // Order Post-Architecture drivers as in the original file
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
    createSelectInputs(
      earlyDesignMultipliersGrid,
      CONSTANTS.COCOMO2.effortMultipliersEarlyDesign,
      CONSTANTS.COCOMO2.ratingsEarlyDesign,
      "c2-ed"
    );

    // --- NEW: Populate Function Point ---
    populateLanguageSelect();
    createSelectInputs(
      environmentFactorsGrid,
      CONSTANTS.FP.ENVIRONMENT_FACTORS,
      CONSTANTS.FP.RATINGS,
      "fp"
    );

    // Final UI setup and calculation
    updateUI();
  }

  initialize();
});
