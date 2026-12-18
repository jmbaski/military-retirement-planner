(() => {
  // assets/js/references/milestones.js
  var isRetiring = (profile2) => profile2.service?.etsType !== "separation";
  var grade = (profile2) => profile2.service?.rank?.replace("-", "").toUpperCase() ?? "";
  var milestoneIn = (scope) => (id, title, category, timing, description, options = {}) => ({
    id: `${scope}-${id}`,
    scope,
    title,
    category,
    timing,
    description,
    kind: options.kind ?? "planning",
    applies: options.applies ?? (() => true),
    checklist: options.checklist ?? true
  });
  var months = (value) => ({ anchor: "ets", unit: "months", value });
  var days = (value) => ({ anchor: "ets", unit: "days", value });
  var dodMilestone = milestoneIn("dod");
  var COMMON_MILESTONES = [
    dodMilestone(
      "tap-initial",
      "Start the Transition Assistance Program",
      "transition",
      (profile2) => isRetiring(profile2) ? months(-24) : months(-18),
      "Retirees can start TAP up to 24 months out; everyone must start no later than 365 days before leaving. Begin your Individual Transition Plan."
    ),
    dodMilestone(
      "tap-counseling",
      "Complete pre-separation counseling",
      "transition",
      months(-12),
      "Required no later than 365 days before your date. Covers benefits, the TAP tracks and your transition plan."
    ),
    dodMilestone(
      "vmet-jst",
      "Get your VMET and JST",
      "records",
      months(-9),
      "Download your Verification of Military Experience and Training and your Joint Services Transcript, and check them for errors."
    ),
    dodMilestone(
      "ptdy-approval",
      "Get PTDY approved",
      "leave",
      months(-8),
      "Route house-hunting and job-hunting permissive TDY for approval.",
      {
        applies: (profile2) => Number(profile2.transition?.houseHuntingDays ?? 0) > 0 || Number(profile2.transition?.jobHuntingDays ?? 0) > 0
      }
    ),
    dodMilestone(
      "leave-approval",
      "Get terminal leave approved",
      "leave",
      months(-8),
      "Route your terminal (separation) leave request for approval.",
      {
        applies: (profile2) => Number(profile2.transition?.terminalLeaveDays ?? 0) > 0
      }
    ),
    dodMilestone(
      "medical-records",
      "Request your medical records",
      "medical",
      days(-200),
      "Get copies of your service treatment records early, for your VA claim and for a VSO to review."
    ),
    dodMilestone(
      "bdd-open",
      "VA BDD filing window opens",
      "va",
      days(-180),
      "Benefits Delivery at Discharge: you can file a VA disability claim from 180 days before you leave.",
      { kind: "window", checklist: false }
    ),
    dodMilestone(
      "bdd-submit",
      "File your VA claim (BDD)",
      "va",
      days(-150),
      "A target inside the BDD window that leaves time for exams. Don't wait for the last eligible day."
    ),
    dodMilestone(
      "bdd-close",
      "VA BDD filing window closes",
      "va",
      days(-90),
      "Last day to file under BDD. After this you can still file, but not as a BDD claim.",
      { kind: "deadline", checklist: false }
    ),
    dodMilestone(
      "dd2648",
      "Complete DD Form 2648",
      "transition",
      days(-150),
      "The pre-separation counseling checklist. Review it with your transition counselor."
    ),
    dodMilestone(
      "skillbridge",
      "SkillBridge window may open",
      "leave",
      { anchor: "ets", unit: "skillbridge" },
      "Based on the SkillBridge days in your plan. Participation and dates need command approval.",
      {
        kind: "window",
        checklist: false,
        applies: (profile2) => profile2.transition?.skillbridge === true && Number(profile2.transition?.skillbridgeMaxDays ?? 0) > 0
      }
    ),
    dodMilestone(
      "physical",
      "Complete your separation history and physical",
      "medical",
      days(-120),
      "The separation health assessment. Bring up every condition you plan to claim."
    ),
    dodMilestone(
      "capstone",
      "Complete the TAP Capstone",
      "transition",
      days(-90),
      "Your commander verifies you met the Career Readiness Standards. Required before you leave.",
      { kind: "deadline" }
    ),
    dodMilestone(
      "dd2656",
      "Submit DD Form 2656",
      "administrative",
      days(-60),
      "Sets up your retired pay account and your Survivor Benefit Plan election.",
      { applies: isRetiring }
    ),
    dodMilestone(
      "health-coverage",
      "Line up health coverage after service",
      "medical",
      days(-60),
      (profile2) => isRetiring(profile2) ? "Choose TRICARE Prime or Select. Enroll within 90 days after your retirement date to keep coverage continuous." : "Check whether you qualify for TAMP's 180 days of transitional coverage, and compare CHCBP and employer plans.",
      { applies: () => true }
    ),
    dodMilestone(
      "terminal",
      "Terminal leave begins (estimate)",
      "leave",
      { anchor: "ets", unit: "terminal" },
      "Estimated from the terminal leave days in your plan, counted back from your date. Subject to approval.",
      {
        checklist: false,
        applies: (profile2) => Number(profile2.transition?.terminalLeaveDays ?? 0) > 0
      }
    ),
    dodMilestone(
      "ptdy-start",
      "House/job-hunting PTDY begins (estimate)",
      "leave",
      { anchor: "ets", unit: "ptdy" },
      "Assumes PTDY comes right before terminal leave. Confirm the approved order.",
      {
        checklist: false,
        applies: (profile2) => Number(profile2.transition?.houseHuntingDays ?? 0) + Number(profile2.transition?.jobHuntingDays ?? 0) > 0
      }
    ),
    dodMilestone(
      "dd214",
      "Review and sign your DD Form 214",
      "administrative",
      days(-1),
      "Check every block before you sign. Corrections are much harder after you leave."
    ),
    dodMilestone(
      "transition-date",
      (profile2) => isRetiring(profile2) ? "Retirement date" : "Separation date",
      "retirement",
      days(0),
      "Your date from Plan Setup.",
      { checklist: false, kind: "event" }
    ),
    dodMilestone(
      "vgli",
      "Convert SGLI to VGLI",
      "va",
      days(240),
      "Apply within 240 days after you leave to get VGLI without health questions. You can still apply up to 1 year and 120 days after.",
      { kind: "deadline" }
    )
  ];
  var RENAMED_CHECKLIST_IDS = Object.freeze({
    "navy-tap-initial": "dod-tap-initial",
    "navy-tap-counseling": "dod-tap-counseling",
    "navy-vmet-jst": "dod-vmet-jst",
    "navy-ptdy-approval": "dod-ptdy-approval",
    "navy-leave-approval": "dod-leave-approval",
    "navy-medical-records": "dod-medical-records",
    "navy-bdd-submit": "dod-bdd-submit",
    "navy-dd2648": "dod-dd2648",
    "navy-physical": "dod-physical",
    "navy-capstone": "dod-capstone",
    "navy-dd2656": "dod-dd2656",
    "navy-dd214": "dod-dd214"
  });
  var navyMilestone = milestoneIn("navy");
  var NAVY_MILESTONES = [
    navyMilestone(
      "fleet-reserve-senior",
      "Submit Fleet Reserve request (E-7 to E-9)",
      "administrative",
      months(-24),
      "The Fleet Reserve request window opens about 24 months before your date. Check the current submission window.",
      {
        kind: "window",
        applies: (profile2) => isRetiring(profile2) && ["E7", "E8", "E9"].includes(grade(profile2))
      }
    ),
    navyMilestone(
      "fleet-reserve-junior",
      "Submit Fleet Reserve request (E-6 and below)",
      "administrative",
      months(-18),
      "The Fleet Reserve request window opens about 18 months before your date. Check the current submission window.",
      {
        kind: "window",
        applies: (profile2) => isRetiring(profile2) && /^E[1-6]$/.test(grade(profile2))
      }
    ),
    navyMilestone(
      "pdrl-tdrl",
      "Submit PDRL/TDRL message to TSC",
      "administrative",
      months(-9),
      "Coordinate disability retirement paperwork with your TSC.",
      { applies: (profile2) => profile2.service?.medicalRetirement === true }
    ),
    navyMilestone(
      "nppsc-1900",
      "Submit NPPSC 1900/1 and awards to TSC",
      "administrative",
      months(-9),
      "Retirement processing paperwork and your awards history.",
      { applies: isRetiring }
    ),
    navyMilestone(
      "final-approval",
      "Submit final approval message to TSC",
      "administrative",
      months(-7),
      "Send the final retirement approval message to your TSC.",
      { applies: isRetiring }
    ),
    navyMilestone(
      "award",
      "Submit end-of-tour award",
      "command",
      days(-120),
      "Draft and route your end-of-tour award through the command."
    ),
    navyMilestone(
      "evaluation",
      "Submit separation evaluation",
      "command",
      days(-120),
      "Your final FITREP or EVAL."
    ),
    navyMilestone(
      "checkout",
      "Submit command checkout sheet to TSC",
      "command",
      days(-30),
      "Finish command checkout and turn the sheet in to your TSC."
    )
  ];
  var NAVY_OVERRIDES = Object.freeze({
    "dod-vmet-jst": {
      title: "Submit VMET and JST to TSC",
      description: "Download your Verification of Military Experience and Training and Joint Services Transcript, check them, and send them to your TSC."
    },
    "dod-ptdy-approval": {
      title: "Submit approved PTDY to TSC",
      description: "Send your approved house-hunting and job-hunting PTDY to your TSC."
    },
    "dod-leave-approval": {
      title: "Submit approved separation leave to TSC",
      description: "Send your approved terminal leave to your TSC."
    }
  });

  // assets/js/utils/utils.js
  function $(selector, root = document) {
    return root.querySelector(selector);
  }
  function createElement(tag, className = "", text = "") {
    const element = document.createElement(tag);
    if (className) {
      element.className = className;
    }
    if (text != null) {
      element.textContent = text;
    }
    return element;
  }
  function roundCents(value) {
    return Math.round((value + Number.EPSILON) * 100) / 100;
  }
  var USD_FORMATTER = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  var WHOLE_USD_FORMATTER = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  });
  function isRecord(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }
  function todayUTC(now = /* @__PURE__ */ new Date()) {
    return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  }
  function parseISODate(value) {
    if (typeof value !== "string") return null;
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    if (!match) return null;
    const [, year, month, day] = match.map(Number);
    const date = new Date(
      Date.UTC(year, month - 1, day)
    );
    return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day ? date : null;
  }
  var VALID_TAX_STATES = new Set(
    "AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY".split(" ")
  );

  // assets/js/storage.js
  var STORAGE_KEYS = Object.freeze({
    profile: "retirement-planner.profile.v1",
    checklist: "retirement-planner.checklist.v2",
    claims: "retirement-planner.claims.v1",
    evidence: "retirement-planner.evidence.v1",
    resources: "retirement-planner.resources.v1",
    ceremony: "retirement-planner.ceremony.v1"
  });
  var FLAG_KEYS = Object.freeze({
    visited: { key: "retirement-planner.visited", legacy: "visited" },
    ceremonyNavRevealed: { key: "retirement-planner.ceremonyNavRevealed", legacy: "ceremonyNavRevealed" },
    // Set after the first swipe on Money's income card; stops the swipe hint.
    moneySwipeLearned: { key: "retirement-planner.moneySwipeLearned", legacy: null }
  });
  function flagKey(name) {
    const flag = FLAG_KEYS[name];
    if (!flag) throw new RangeError(`Unknown flag: ${name}`);
    const old = flag.legacy ? localStorage.getItem(flag.legacy) : null;
    if (old !== null) {
      if (localStorage.getItem(flag.key) === null) localStorage.setItem(flag.key, old);
      localStorage.removeItem(flag.legacy);
    }
    return flag.key;
  }
  function getFlag(name) {
    return localStorage.getItem(flagKey(name)) === "true";
  }
  function setFlag(name, on = true) {
    const key = flagKey(name);
    if (on) localStorage.setItem(key, "true");
    else localStorage.removeItem(key);
  }
  var LEGACY_CHECKLIST_MAPPING = Object.freeze({
    bdd: "legacy-bdd-review",
    eligibility: "legacy-eligibility",
    records: "legacy-records",
    transition: "legacy-transition"
  });
  var MILITARY_PAY_KEYS = Object.freeze({
    baseAndBas: "military-pay.v1",
    bahRates: "bah-rates.v1",
    bahZipMap: "bah-zip-map.v1"
  });
  var MAX_RESOURCE_FILE_BYTES = 1024 * 1024;
  var RESOURCE_CATEGORIES = Object.freeze([
    "navy",
    "army",
    "airforce",
    "marinecorps",
    "spaceforce",
    "coastguard",
    "retirement",
    "va",
    "regulations",
    "vso",
    "healthcare",
    "transition",
    "employment",
    "other"
  ]);
  var RESOURCE_FIELDS = Object.freeze({
    title: 160,
    organization: 160,
    contact: 160,
    phone: 80,
    email: 254,
    address: 1e3,
    notes: 3e3
  });
  var DEFAULT_PROFILE = {
    version: 1,
    service: {
      branch: "navy",
      rank: "",
      adsd: "",
      ets: "",
      etsType: "retirement",
      ceremonyDate: "",
      paySystem: "high3",
      paySystemManual: false
    },
    transition: {
      skillbridge: false,
      skillbridgeMaxDays: null,
      terminalLeaveDays: 0,
      houseHuntingDays: 0,
      jobHuntingDays: 0
    },
    retirement: {
      high3Average: 0,
      // high3Average is worked out from pay grade, ADSD and ETS (calculators/high3.js),
      // unless high3Override is set. Both are $/month.
      high3Override: null,
      // Next year's basic-pay raise in percent (4.5 = 4.5%); null uses the enacted or assumed raise.
      nextRaisePercent: null,
      serviceOverrideMonths: null
    },
    household: {
      maritalStatus: "married",
      spouse: true,
      children: 0,
      // VA compensation: how many of the children are 18-23 and in school, and dependent parents (0-2).
      childrenInSchool: 0,
      dependentParents: 0,
      otherDependents: 0
    },
    militaryIncome: {
      dutyStationZip: "",
      basePayOverride: null,
      basEnabled: true,
      basII: false,
      basOverride: null,
      bahEnabled: true,
      bahWithDependents: null,
      bahOverride: null,
      specialPayMonthly: 0,
      spouseAnnualSalary: null,
      memberDeductionsMonthly: 0,
      spouseDeductionsMonthly: 0,
      otherDeductionsMonthly: 0,
      // Federal income tax exclusions (no field yet; the current-pay tax estimate reads them).
      // Filing status, state and tax year for current pay come from `financial`.
      basicPayFederalExemptMonthly: 0,
      specialPayFederalExemptMonthly: 0
    },
    employment: {
      memberAnnualSalary: null,
      memberHourlyRate: null,
      memberHoursPerWeek: 40,
      memberWeeksPerYear: 52,
      spouseAnnualSalary: null,
      spouseHourlyRate: null,
      spouseHoursPerWeek: 40,
      spouseWeeksPerYear: 52,
      spouseThresholdEnabled: false,
      spouseThresholdAnnual: null
    },
    financial: {
      filingStatus: "mfj",
      state: ""
    },
    deductions: {
      sbpMonthly: 0,
      tricareMonthly: 0,
      memberEmploymentMonthly: 0,
      spouseEmploymentMonthly: 0,
      otherMonthly: 0
    }
  };
  function readJSON(key) {
    const raw = localStorage.getItem(key);
    return raw === null ? null : JSON.parse(raw);
  }
  function writeJSON(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
    return value;
  }
  function readRecord(key) {
    try {
      const value = readJSON(key);
      return isRecord(value) ? value : null;
    } catch {
      return null;
    }
  }
  function foldDuplicateKeys(saved) {
    if (!isRecord(saved)) return saved;
    const profile2 = structuredClone(saved);
    const retirement = isRecord(profile2.retirement) ? profile2.retirement : profile2.retirement = {};
    const service = isRecord(profile2.service) ? profile2.service : profile2.service = {};
    const household = isRecord(profile2.household) ? profile2.household : profile2.household = {};
    const financial = isRecord(profile2.financial) ? profile2.financial : profile2.financial = {};
    const military = isRecord(profile2.militaryIncome) ? profile2.militaryIncome : null;
    if (["high3", "brs"].includes(retirement.paySystem)) {
      service.paySystem = retirement.paySystem;
    }
    delete retirement.paySystem;
    if (retirement.high3Override == null && Number(retirement.high3Average) > 0 && (retirement.high3Manual === true || retirement.high3Manual === void 0 && !("high3Override" in retirement))) {
      retirement.high3Override = Number(retirement.high3Average);
    }
    delete retirement.high3Manual;
    if (military) {
      if (retirement.serviceOverrideMonths == null && military.serviceOverrideMonths != null) {
        retirement.serviceOverrideMonths = military.serviceOverrideMonths;
      }
      for (const key of ["serviceOverrideMonths", "taxState", "spouseTaxState", "taxFilingStatus", "taxYear"]) {
        delete military[key];
      }
    }
    if (household.spouse === false && (household.maritalStatus ?? "married") === "married") {
      household.maritalStatus = "single";
    }
    if (household.maritalStatus !== void 0) {
      household.spouse = household.maritalStatus === "married";
    }
    delete financial.zipcode;
    delete financial.taxYear;
    if (typeof financial.state === "string") {
      financial.state = financial.state.trim().toUpperCase();
    }
    return profile2;
  }
  function mergeProfile(saved = {}) {
    saved = foldDuplicateKeys(saved) ?? {};
    const merged = {
      ...DEFAULT_PROFILE,
      ...saved,
      service: {
        ...DEFAULT_PROFILE.service,
        ...saved.service
      },
      transition: {
        ...DEFAULT_PROFILE.transition,
        ...saved.transition
      },
      retirement: {
        ...DEFAULT_PROFILE.retirement,
        ...saved.retirement
      },
      household: {
        ...DEFAULT_PROFILE.household,
        ...saved.household
      },
      militaryIncome: {
        ...DEFAULT_PROFILE.militaryIncome,
        ...saved.militaryIncome ?? {}
      },
      employment: {
        ...DEFAULT_PROFILE.employment,
        ...saved.employment
      },
      financial: {
        ...DEFAULT_PROFILE.financial,
        ...saved.financial
      },
      deductions: {
        ...DEFAULT_PROFILE.deductions,
        ...saved.deductions ?? {}
      }
    };
    merged.household.spouse = merged.household.maritalStatus === "married";
    return merged;
  }
  function getProfile() {
    try {
      const saved = readJSON(STORAGE_KEYS.profile);
      return saved === null ? mergeProfile() : mergeProfile(saved);
    } catch (error) {
      console.error("Unable to load profile:", error);
      return mergeProfile();
    }
  }
  function saveProfile(profile2) {
    if (isRecord(profile2?.household) && profile2.household.maritalStatus !== void 0) {
      profile2 = { ...profile2, household: { ...profile2.household, spouse: profile2.household.maritalStatus === "married" } };
    }
    const normalized = mergeProfile(profile2);
    return writeJSON(STORAGE_KEYS.profile, normalized);
  }
  var EVIDENCE_IN_HAND = Object.freeze(["obtained", "reviewed"]);
  var STATUSES_AFTER_FILING = Object.freeze(["filed", "decision"]);
  var DEFAULT_CEREMONY = Object.freeze({
    version: 1,
    details: {},
    presiding: {},
    emcee: {},
    speaker: {},
    roles: {},
    retiree: {},
    family: [],
    commands: [],
    mentors: [],
    awards: [],
    advancements: [],
    deployments: [],
    tasks: {}
  });
  function getCeremony() {
    const saved = readRecord(STORAGE_KEYS.ceremony) ?? {};
    const ceremony2 = structuredClone(DEFAULT_CEREMONY);
    for (const [key, fallback] of Object.entries(ceremony2)) {
      const value = saved[key];
      if (Array.isArray(fallback)) {
        ceremony2[key] = Array.isArray(value) ? value.filter(isRecord) : [];
      } else if (isRecord(fallback)) {
        ceremony2[key] = isRecord(value) ? value : {};
      }
    }
    return ceremony2;
  }
  function saveCeremony(ceremony2) {
    if (!isRecord(ceremony2)) throw new TypeError("Ceremony must be an object.");
    return writeJSON(STORAGE_KEYS.ceremony, { ...ceremony2, version: 1 });
  }
  var BACKUP_KEYS = STORAGE_KEYS;
  var OPTIONAL_DATASETS = /* @__PURE__ */ new Set(["ceremony"]);
  var V2_DATASETS = Object.keys(BACKUP_KEYS).filter((name) => !OPTIONAL_DATASETS.has(name));

  // assets/js/utils/shell.js
  var MOTION = Object.freeze({
    layout: 225,
    number: 180,
    fade: 150,
    easing: "cubic-bezier(0.2, 0, 0, 1)"
  });
  var ROLL_SELECTOR = [
    "[data-roll]",
    ".metric-value",
    ".outlook-hero-total",
    ".detail-value",
    ".home-income__total",
    ".home-income__sources dd",
    ".home-countdown__days",
    ".home-status__value"
  ].join(", ");
  var REVEAL_SELECTOR = "[data-reveal]";
  var reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  function prefersReducedMotion() {
    return reducedMotionQuery.matches;
  }
  var observer = null;
  function quietly(change) {
    const pending = observer.takeRecords();
    change();
    observer.takeRecords();
    if (pending.length) handleRecords(pending);
  }
  var revealAnimations = /* @__PURE__ */ new WeakMap();
  function setHidden(element, hidden, viaClass) {
    if (viaClass) {
      element.classList.toggle("hidden", hidden);
    } else {
      element.hidden = hidden;
    }
  }
  function runReveal(element, show, viaClass) {
    const running = revealAnimations.get(element);
    let start = show ? 0 : null;
    if (running) {
      start = element.getBoundingClientRect().height;
      running.cancel();
    }
    let natural = 0;
    quietly(() => {
      setHidden(element, false, viaClass);
      natural = element.getBoundingClientRect().height;
    });
    start ??= natural;
    const end = show ? natural : 0;
    if (Math.abs(start - end) < 1) {
      quietly(() => setHidden(element, !show, viaClass));
      return;
    }
    const animation = element.animate(
      [
        { height: `${start}px`, opacity: show ? 0 : 1, overflow: "hidden" },
        { height: `${end}px`, opacity: show ? 1 : 0, overflow: "hidden" }
      ],
      { duration: MOTION.layout, easing: MOTION.easing }
    );
    revealAnimations.set(element, animation);
    animation.finished.then(() => {
      if (revealAnimations.get(element) !== animation) return;
      revealAnimations.delete(element);
      if (!show) quietly(() => setHidden(element, true, viaClass));
    }).catch(() => {
    });
  }
  var rollState = /* @__PURE__ */ new WeakMap();
  var hasDigit = (text) => /\d/.test(text);
  function parseAmount(text) {
    const cleaned = String(text).replace(/[^0-9.-]/g, "");
    if (!cleaned) return null;
    const value = Number(cleaned);
    return Number.isFinite(value) ? value : null;
  }
  function glyph(char, className) {
    const span = document.createElement("span");
    span.className = className;
    span.dataset.char = char.trim() ? char : " ";
    return span;
  }
  function animateRoll(element, previous, next) {
    const width = Math.max(previous.length, next.length);
    const before = previous.padStart(width, " ");
    const after = next.padStart(width, " ");
    const oldAmount = parseAmount(previous);
    const newAmount = parseAmount(next);
    const upward = oldAmount === null || newAmount === null || newAmount >= oldAmount;
    const visual = document.createElement("span");
    visual.className = "roll";
    visual.setAttribute("aria-hidden", "true");
    const moving = [];
    for (let index = 0; index < width; index += 1) {
      const oldChar = before[index];
      const newChar = after[index];
      if (oldChar === newChar) {
        if (newChar !== " ") visual.append(glyph(newChar, "roll__char"));
        continue;
      }
      const slot = document.createElement("span");
      slot.className = "roll__slot";
      const strip = document.createElement("span");
      strip.className = "roll__strip";
      strip.append(
        glyph(upward ? oldChar : newChar, "roll__char"),
        glyph(upward ? newChar : oldChar, "roll__char")
      );
      slot.append(strip);
      visual.append(slot);
      const edge = oldChar === " " ? "in" : newChar === " " ? "out" : null;
      moving.push({ slot, strip, edge });
    }
    const spoken = document.createElement("span");
    spoken.className = "sr-only";
    spoken.textContent = next;
    quietly(() => element.replaceChildren(visual, spoken));
    const options = { duration: MOTION.number, easing: MOTION.easing };
    const finished = moving.map(({ slot, strip, edge }) => {
      if (edge) {
        const full = `${slot.getBoundingClientRect().width}px`;
        slot.animate(
          edge === "in" ? [{ width: "0px" }, { width: full }] : [{ width: full }, { width: "0px" }],
          options
        );
      }
      return strip.animate(
        upward ? [{ transform: "translateY(0)" }, { transform: "translateY(-50%)" }] : [{ transform: "translateY(-50%)" }, { transform: "translateY(0)" }],
        options
      ).finished;
    });
    Promise.all(finished).then(() => {
      if (element.firstChild === visual) {
        quietly(() => {
          element.textContent = next;
        });
      }
    }).catch(() => {
    });
  }
  function fadeIn(element) {
    element.animate([{ opacity: 0.2 }, { opacity: 1 }], { duration: MOTION.fade, easing: MOTION.easing });
  }
  function handleTextChange(element) {
    if (element.dataset.roll === "off") return;
    const previous = rollState.get(element) ?? "";
    const next = element.textContent;
    if (next === previous) return;
    rollState.set(element, next);
    if (prefersReducedMotion() || !element.isConnected) return;
    const ownMarkup = [...element.children].some((child) => !child.matches(".roll, .sr-only"));
    if (ownMarkup) return;
    if (hasDigit(next) && hasDigit(previous)) {
      animateRoll(element, previous, next);
    } else if (next.trim()) {
      fadeIn(element);
    }
  }
  function track(root) {
    if (root.matches?.(ROLL_SELECTOR)) rollState.set(root, root.textContent);
    root.querySelectorAll?.(ROLL_SELECTOR).forEach((element) => rollState.set(element, element.textContent));
  }
  function handleRecords(records) {
    const textTargets = /* @__PURE__ */ new Set();
    for (const record of records) {
      if (record.type === "attributes") {
        const element = record.target;
        if (!element.matches(REVEAL_SELECTOR) || !element.isConnected || prefersReducedMotion()) continue;
        const viaClass = record.attributeName === "class";
        const wasHidden = viaClass ? /(^|\s)hidden(\s|$)/.test(record.oldValue ?? "") : record.oldValue !== null;
        const nowHidden = viaClass ? element.classList.contains("hidden") : element.hidden;
        if (wasHidden !== nowHidden) runReveal(element, !nowHidden, viaClass);
        continue;
      }
      const node = record.target.nodeType === Node.TEXT_NODE ? record.target.parentElement : record.target;
      const target = node?.closest?.(ROLL_SELECTOR);
      if (target) {
        textTargets.add(target);
        continue;
      }
      for (const added of record.addedNodes) {
        if (added.nodeType === Node.ELEMENT_NODE) track(added);
      }
    }
    for (const element of textTargets) handleTextChange(element);
  }
  var detailsAnimations = /* @__PURE__ */ new WeakMap();
  function animateDetails(details, open) {
    const summary = details.querySelector(":scope > summary");
    if (!summary) return;
    const running = detailsAnimations.get(details);
    const start = details.getBoundingClientRect().height;
    running?.cancel();
    if (open) details.open = true;
    const closed = summary.getBoundingClientRect().height + parseFloat(getComputedStyle(details).borderTopWidth || 0) + parseFloat(getComputedStyle(details).borderBottomWidth || 0);
    const end = open ? details.scrollHeight + parseFloat(getComputedStyle(details).borderTopWidth || 0) + parseFloat(getComputedStyle(details).borderBottomWidth || 0) : closed;
    details.classList.toggle("is-closing", !open);
    const animation = details.animate(
      [{ height: `${start}px`, overflow: "hidden" }, { height: `${end}px`, overflow: "hidden" }],
      { duration: MOTION.layout, easing: MOTION.easing }
    );
    detailsAnimations.set(details, animation);
    animation.finished.then(() => {
      if (detailsAnimations.get(details) !== animation) return;
      detailsAnimations.delete(details);
      details.classList.remove("is-closing");
      if (!open) details.open = false;
    }).catch(() => {
    });
  }
  function handleSummaryClick(event) {
    const summary = event.target.closest("summary");
    const details = summary?.parentElement;
    if (event.defaultPrevented) return;
    if (!details || details.tagName !== "DETAILS" || details.dataset.motion === "off") return;
    if (prefersReducedMotion()) return;
    const control2 = event.target.closest("a, button, input, select, textarea");
    if (control2 && summary.contains(control2)) return;
    event.preventDefault();
    const opening = !details.open || details.classList.contains("is-closing");
    if (opening && details.name) {
      document.querySelectorAll(`details[name="${CSS.escape(details.name)}"]`).forEach((other) => {
        if (other !== details && other.open) animateDetails(other, false);
      });
    }
    animateDetails(details, opening);
  }
  function initializeMotion(root = document.body) {
    if (observer || !root) return;
    track(root);
    document.addEventListener("click", handleSummaryClick);
    observer = new MutationObserver(handleRecords);
    observer.observe(root, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["hidden", "class"],
      attributeOldValue: true
    });
  }
  var SUPPORTED_BRANCHES = /* @__PURE__ */ new Set([
    "navy",
    "army",
    "airforce",
    "marinecorps",
    "spaceforce",
    "coastguard"
  ]);
  function applyBranchTheme(branch = "navy") {
    document.documentElement.dataset.branch = SUPPORTED_BRANCHES.has(branch) ? branch : "navy";
  }
  var STICKY_SELECTORS = [".workspace-header", ".claims-summary", ".claims-tracked-header"].join(",");
  var FOCUS_GAP = 12;
  function initializeFocusVisibility() {
    let frameId = 0;
    function getSafeTop(target) {
      const targetRect = target.getBoundingClientRect();
      let safeTop = 0;
      const blockers = [
        ...document.querySelectorAll(STICKY_SELECTORS)
      ].sort(
        (a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top
      );
      for (const blocker of blockers) {
        if (blocker.contains(target)) {
          continue;
        }
        const style = getComputedStyle(blocker);
        if (style.position !== "sticky" && style.position !== "fixed") {
          continue;
        }
        if (style.display === "none" || style.visibility === "hidden") {
          continue;
        }
        const rect = blocker.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0 || rect.bottom <= 0) {
          continue;
        }
        if (rect.right <= targetRect.left || rect.left >= targetRect.right) {
          continue;
        }
        if (rect.top <= safeTop + FOCUS_GAP) {
          safeTop = Math.max(safeTop, rect.bottom);
        }
      }
      return safeTop + FOCUS_GAP;
    }
    function ensureFocusVisible(target) {
      if (!(target instanceof HTMLElement) || !target.isConnected || target.getClientRects().length === 0) {
        return;
      }
      if (target.closest('dialog, [aria-modal="true"], #sidebar, .skip-link')) {
        return;
      }
      if (target === document.body || target === document.documentElement) {
        return;
      }
      const rect = target.getBoundingClientRect();
      const stickyParent = target.closest(STICKY_SELECTORS);
      if (stickyParent) {
        const style = getComputedStyle(stickyParent);
        const isSticky = style.position === "sticky" || style.position === "fixed";
        const isVisible = rect.top >= 0 && rect.bottom <= window.innerHeight;
        if (isSticky && isVisible) {
          return;
        }
      }
      const safeTop = getSafeTop(target);
      const safeBottom = window.innerHeight - FOCUS_GAP;
      const availableHeight = safeBottom - safeTop;
      if (availableHeight <= 0) return;
      let delta = 0;
      if (rect.height > availableHeight) {
        if (rect.top < safeTop || rect.top >= safeBottom) {
          delta = rect.top - safeTop;
        }
      } else if (rect.top < safeTop) {
        delta = rect.top - safeTop;
      } else if (rect.bottom > safeBottom) {
        delta = rect.bottom - safeBottom;
      }
      if (Math.abs(delta) > 1) {
        window.scrollBy({ top: delta, left: 0, behavior: "instant" });
      }
    }
    function handleFocusIn(event) {
      const target = event.target;
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        if (document.activeElement !== target) {
          return;
        }
        ensureFocusVisible(target);
        frameId = requestAnimationFrame(() => {
          if (document.activeElement === target) {
            ensureFocusVisible(target);
          }
        });
      });
    }
    document.addEventListener("focusin", handleFocusIn);
    return function destroyFocusVisibility() {
      cancelAnimationFrame(frameId);
      document.removeEventListener("focusin", handleFocusIn);
    };
  }
  var announcers = /* @__PURE__ */ new WeakMap();
  var PRIORITIES = ["polite", "assertive"];
  var DEFAULT_DELAY = 75;
  function initializeAnnouncements(root = document.body) {
    if (announcers.has(root)) {
      return announcers.get(root);
    }
    const channels = {};
    for (const priority of PRIORITIES) {
      const region = document.createElement("div");
      region.className = "app-announcement";
      region.dataset.announcement = priority;
      region.setAttribute(
        "role",
        priority === "assertive" ? "alert" : "status"
      );
      region.setAttribute("aria-live", priority);
      region.setAttribute("aria-atomic", "true");
      root.append(region);
      channels[priority] = {
        region,
        timer: null
      };
    }
    announcers.set(root, channels);
    return channels;
  }
  function announce(message, {
    priority = "polite",
    root = document.body,
    delay = DEFAULT_DELAY
  } = {}) {
    if (!PRIORITIES.includes(priority)) {
      throw new RangeError(
        `Invalid announcement priority: ${priority}`
      );
    }
    const text = String(message ?? "").trim();
    if (!text) return;
    const channels = initializeAnnouncements(root);
    const channel = channels[priority];
    clearTimeout(channel.timer);
    channel.region.textContent = "";
    channel.timer = setTimeout(() => {
      channel.timer = null;
      if (!channel.region.isConnected) return;
      if (root instanceof HTMLDialogElement && !root.open) return;
      channel.region.textContent = text;
    }, Math.max(0, delay));
  }
  var MIN_VISIBLE_MS = 250;
  var STAGGER_MS = 40;
  var SKELETON_SELECTOR = "[data-skeleton]";
  var LOADING = '[data-skeleton]:not([data-skeleton="ready"])';
  var visibleUntil = 0;
  var initialized = false;
  function wait(ms) {
    return new Promise((resolve) => window.setTimeout(resolve, Math.max(0, ms)));
  }
  function revealSkeleton(section) {
    if (!section.matches(SKELETON_SELECTOR)) return;
    section.dataset.skeleton = "ready";
    section.removeAttribute("aria-busy");
  }
  async function releaseSkeleton(section, delay = 0) {
    if (!section) return;
    await wait(visibleUntil - performance.now() + delay);
    revealSkeleton(section);
  }
  function releaseAll() {
    const stagger = prefersReducedMotion() ? 0 : STAGGER_MS;
    let order = 0;
    document.querySelectorAll(LOADING).forEach((section) => {
      releaseSkeleton(section, order * stagger);
      order += 1;
    });
  }
  function initializeSkeletons() {
    if (initialized) return;
    initialized = true;
    visibleUntil = performance.now() + MIN_VISIBLE_MS;
    if (document.readyState === "complete") {
      releaseAll();
    } else {
      document.addEventListener("DOMContentLoaded", releaseAll, { once: true });
    }
  }
  var LEAVE_MS = 160;
  var leaving = false;
  function navigateTo(url, { replace = false } = {}) {
    const go = () => {
      if (replace) window.location.replace(url);
      else window.location.href = url;
    };
    if (leaving) return;
    if (prefersReducedMotion()) {
      go();
      return;
    }
    leaving = true;
    document.documentElement.classList.add("is-leaving");
    window.setTimeout(go, LEAVE_MS);
  }
  function isPageLink(link, event) {
    if (event.defaultPrevented || event.button !== 0) return false;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false;
    if (link.dataset.transition === "off" || link.hasAttribute("download")) return false;
    const target = link.getAttribute("target");
    if (target && target !== "_self") return false;
    const url = new URL(link.href, window.location.href);
    if (url.origin !== window.location.origin) return false;
    if (url.pathname === window.location.pathname && url.search === window.location.search) return false;
    return /(\.html?|\/)$/i.test(url.pathname);
  }
  function initializePageTransitions() {
    document.addEventListener("click", (event) => {
      const link = event.target.closest?.("a[href]");
      if (!link || !isPageLink(link, event)) return;
      event.preventDefault();
      navigateTo(link.href);
    });
    window.addEventListener("pageshow", (event) => {
      if (!event.persisted) return;
      leaving = false;
      document.documentElement.classList.remove("is-leaving");
    });
  }
  var CEREMONY_LINK_SELECTOR = '[data-nav="ceremony"]';
  var REVEAL_MS = 2200;
  var OPEN_MS = 280;
  var LOAD_DELAY_MS = 450;
  var CEREMONY_PAGE = "ceremony.html";
  function ceremonyUnlocked(profile2 = getProfile()) {
    const service = profile2?.service ?? {};
    return Boolean(service.ceremonyDate) && service.etsType === "retirement";
  }
  function boxOf(link) {
    const style = getComputedStyle(link);
    return {
      height: `${link.offsetHeight}px`,
      paddingTop: style.paddingTop,
      paddingBottom: style.paddingBottom,
      marginBottom: style.marginBottom
    };
  }
  var closedBox = { height: "0px", paddingTop: "0px", paddingBottom: "0px", marginBottom: "0px" };
  function whenVisible(element, callback) {
    const observer2 = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer2.disconnect();
      callback();
    });
    observer2.observe(element);
  }
  function remember(revealed) {
    try {
      setFlag("ceremonyNavRevealed", revealed);
    } catch {
    }
  }
  function playReveal(link) {
    link.hidden = false;
    remember(true);
    if (prefersReducedMotion()) return;
    const open = boxOf(link);
    link.classList.add("is-revealing");
    link.animate(
      [{ ...closedBox, overflow: "hidden" }, { ...open, overflow: "hidden" }],
      { duration: OPEN_MS, easing: MOTION.easing }
    );
    window.setTimeout(() => link.classList.remove("is-revealing"), REVEAL_MS);
  }
  function revealCeremonyLink(link, { delay }) {
    link.classList.add("is-waiting");
    whenVisible(link.parentElement, () => window.setTimeout(() => {
      if (!link.classList.contains("is-waiting")) return;
      link.classList.remove("is-waiting");
      playReveal(link);
    }, delay));
  }
  function conceal(link, { animate }) {
    if (link.hidden) return;
    if (!animate || prefersReducedMotion()) {
      link.hidden = true;
      return;
    }
    const animation = link.animate(
      [{ ...boxOf(link), opacity: 1, overflow: "hidden" }, { ...closedBox, opacity: 0, overflow: "hidden" }],
      { duration: MOTION.layout, easing: MOTION.easing }
    );
    animation.finished.then(() => {
      link.hidden = true;
    }).catch(() => {
    });
  }
  function syncCeremonyNav({ live = false } = {}) {
    const show = ceremonyUnlocked();
    const alreadyRevealed = getFlag("ceremonyNavRevealed");
    document.querySelectorAll(CEREMONY_LINK_SELECTOR).forEach((link) => {
      if (show) {
        if (!link.hidden) return;
        if (alreadyRevealed) {
          link.hidden = false;
        } else if (!link.classList.contains("is-waiting")) {
          revealCeremonyLink(link, { delay: live ? 120 : LOAD_DELAY_MS });
        }
      } else {
        link.classList.remove("is-waiting");
        conceal(link, { animate: live });
      }
    });
    if (!show) remember(false);
  }
  function guardCeremonyPage() {
    const onCeremonyPage = window.location.pathname.toLowerCase().endsWith(`/${CEREMONY_PAGE}`);
    if (!onCeremonyPage || ceremonyUnlocked()) return false;
    window.location.replace("setup.html?tab=service&field=ceremonyDate");
    return true;
  }
  function initializeCeremonyNav() {
    syncCeremonyNav();
    window.addEventListener("storage", () => syncCeremonyNav({ live: true }));
  }

  // assets/js/utils/components.js
  var sessions = /* @__PURE__ */ new WeakMap();
  function canFocus(element) {
    return element instanceof HTMLElement && element.isConnected && !element.matches(":disabled") && !element.closest("[inert], [hidden]") && element.getClientRects().length > 0 && getComputedStyle(element).visibility === "visible";
  }
  function tryFocus(element) {
    if (!canFocus(element)) return false;
    element.focus({ preventScroll: true });
    return document.activeElement === element;
  }
  function resolveTarget(target) {
    return typeof target === "function" ? target() : target;
  }
  function restoreFocus(dialog3, session) {
    if (sessions.get(dialog3) !== session) return;
    sessions.delete(dialog3);
    if (document.querySelector("dialog:modal")) {
      return;
    }
    const candidates = [
      session.invoker,
      resolveTarget(session.replacement),
      resolveTarget(session.fallback)
    ];
    for (const candidate of candidates) {
      if (tryFocus(candidate)) return;
    }
    tryFocus(document.getElementById("main-content"));
  }
  function openManagedDialog(dialog3, {
    initialFocus = null,
    invoker = document.activeElement,
    replacement = null,
    fallback = null
  } = {}) {
    if (!(dialog3 instanceof HTMLDialogElement)) {
      throw new TypeError(
        "Expected a native HTMLDialogElement."
      );
    }
    if (dialog3.open) return false;
    const previous = sessions.get(dialog3);
    if (previous) {
      dialog3.removeEventListener(
        "close",
        previous.handleClose
      );
    }
    const session = {
      invoker,
      replacement,
      fallback,
      handleClose: null
    };
    session.handleClose = () => {
      requestAnimationFrame(() => {
        if (!dialog3.open) {
          restoreFocus(dialog3, session);
        }
      });
    };
    sessions.set(dialog3, session);
    dialog3.returnValue = "";
    try {
      dialog3.showModal();
    } catch (error) {
      sessions.delete(dialog3);
      throw error;
    }
    dialog3.addEventListener(
      "close",
      session.handleClose,
      { once: true }
    );
    tryFocus(resolveTarget(initialFocus));
    return true;
  }
  var dialog = null;
  function build() {
    dialog = document.createElement("dialog");
    dialog.className = "app-dialog confirm-dialog";
    dialog.setAttribute("aria-labelledby", "confirm-dialog-title");
    dialog.setAttribute("aria-describedby", "confirm-dialog-body");
    dialog.innerHTML = `
        <form method="dialog" class="confirm-dialog__form">
          <div class="app-dialog-header">
            <h2 id="confirm-dialog-title" class="section-title section-title--serif"></h2>
          </div>
          <div class="app-dialog-body confirm-dialog__body">
            <p id="confirm-dialog-body"></p>
            <div class="confirm-dialog__type" hidden>
              <label for="confirm-dialog-input" class="form-label"></label>
              <input id="confirm-dialog-input" class="form-control" autocomplete="off" spellcheck="false">
            </div>
          </div>
          <div class="app-dialog-footer">
            <button type="button" class="btn btn-secondary" data-confirm="cancel">Cancel</button>
            <button type="submit" class="btn" data-confirm="ok" value="ok"></button>
          </div>
        </form>`;
    document.body.append(dialog);
  }
  function confirmAction({
    title,
    body = "",
    confirmLabel = "Confirm",
    tone = "danger",
    typeToConfirm = ""
  } = {}) {
    if (!dialog) build();
    const invoker = document.activeElement;
    const titleElement = dialog.querySelector("#confirm-dialog-title");
    const bodyElement = dialog.querySelector("#confirm-dialog-body");
    const typeRow = dialog.querySelector(".confirm-dialog__type");
    const input = dialog.querySelector("#confirm-dialog-input");
    const label = typeRow.querySelector("label");
    const ok = dialog.querySelector('[data-confirm="ok"]');
    const cancel = dialog.querySelector('[data-confirm="cancel"]');
    titleElement.textContent = title;
    bodyElement.textContent = body;
    ok.textContent = confirmLabel;
    ok.className = `btn ${tone === "danger" ? "btn-danger" : "btn-primary"}`;
    typeRow.hidden = !typeToConfirm;
    input.value = "";
    label.textContent = typeToConfirm ? `Type ${typeToConfirm} to confirm` : "";
    const matches = () => !typeToConfirm || input.value.trim().toUpperCase() === typeToConfirm.toUpperCase();
    const sync = () => {
      ok.disabled = !matches();
    };
    sync();
    return new Promise((resolve) => {
      let settled = false;
      const finish = (result) => {
        if (settled) return;
        settled = true;
        input.removeEventListener("input", sync);
        cancel.removeEventListener("click", onCancel);
        dialog.removeEventListener("close", onClose);
        if (dialog.open) dialog.close();
        requestAnimationFrame(() => {
          if (invoker instanceof HTMLElement && invoker.isConnected) invoker.focus({ preventScroll: true });
        });
        resolve(result);
      };
      const onCancel = () => finish(false);
      const onClose = () => finish(dialog.returnValue === "ok" && matches());
      input.addEventListener("input", sync);
      cancel.addEventListener("click", onCancel);
      dialog.addEventListener("close", onClose);
      dialog.returnValue = "";
      dialog.showModal();
      (typeToConfirm ? input : cancel).focus();
    });
  }
  var SLIDE_MS = 360;
  var SLIDE_EASING = "cubic-bezier(0.22, 0.61, 0.36, 1)";
  function createSlidingTabs(tablist, { onChange, container: containerOption = null, initial = null } = {}) {
    if (!tablist) return null;
    const tabs = [...tablist.querySelectorAll('[role="tab"]')];
    const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));
    const container = containerOption ?? panels[0]?.parentElement;
    const indicator = tablist.querySelector(".slide-tabs__indicator");
    if (!tabs.length || panels.some((panel) => !panel) || !container) return null;
    let current = Math.max(0, tabs.findIndex((tab) => tab.getAttribute("aria-selected") === "true"));
    let running = [];
    function placeIndicator() {
      if (!indicator) return;
      const tab = tabs[current];
      indicator.style.setProperty("--tab-x", `${tab.offsetLeft}px`);
      indicator.style.setProperty("--tab-w", `${tab.offsetWidth}px`);
    }
    function markSelected(index) {
      tabs.forEach((tab, i) => {
        const selected = i === index;
        tab.setAttribute("aria-selected", String(selected));
        tab.tabIndex = selected ? 0 : -1;
      });
      tablist.dataset.selected = tabs[index].dataset.hash || String(index);
    }
    function finishRunning() {
      for (const animation of running) animation.finish();
      running = [];
    }
    function slide(from, to, direction) {
      const startHeight = container.getBoundingClientRect().height;
      const top = from.getBoundingClientRect().top - container.getBoundingClientRect().top;
      to.hidden = false;
      Object.assign(from.style, {
        position: "absolute",
        insetInline: "0",
        top: `${top}px`
      });
      const endHeight = container.getBoundingClientRect().height;
      const offset = direction > 0 ? "100%" : "-100%";
      const away = direction > 0 ? "-100%" : "100%";
      const options = { duration: SLIDE_MS, easing: SLIDE_EASING };
      container.style.overflow = "clip";
      const outgoing = from.animate(
        [{ transform: "translateX(0)", opacity: 1 }, { transform: `translateX(${away})`, opacity: 0 }],
        options
      );
      const incoming = to.animate(
        [{ transform: `translateX(${offset})`, opacity: 0 }, { transform: "translateX(0)", opacity: 1 }],
        options
      );
      const height = Math.abs(startHeight - endHeight) < 1 ? null : container.animate(
        [{ height: `${startHeight}px` }, { height: `${endHeight}px` }],
        { duration: Math.max(MOTION.layout, SLIDE_MS - 60), easing: MOTION.easing }
      );
      running = [outgoing, incoming, height].filter(Boolean);
      outgoing.finished.catch(() => {
      }).then(() => {
        from.hidden = true;
        from.style.removeProperty("position");
        from.style.removeProperty("inset-inline");
        from.style.removeProperty("top");
        container.style.removeProperty("overflow");
      });
    }
    function select(index, { focus = false, animate = true, record = true } = {}) {
      if (index < 0 || index >= tabs.length) return;
      if (focus) tabs[index].focus();
      if (index === current) return;
      finishRunning();
      const from = panels[current];
      const to = panels[index];
      const direction = index > current ? 1 : -1;
      current = index;
      markSelected(index);
      placeIndicator();
      if (!animate || prefersReducedMotion()) {
        from.hidden = true;
        to.hidden = false;
      } else {
        slide(from, to, direction);
      }
      const hash = tabs[index].dataset.hash;
      if (record && hash) {
        history.replaceState(null, "", `#${hash}`);
      }
      onChange?.(index, tabs[index], to);
    }
    function indexFromHash() {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      if (!hash) return -1;
      return tabs.findIndex((tab) => tab.dataset.hash === hash);
    }
    tablist.addEventListener("click", (event) => {
      const tab = event.target.closest('[role="tab"]');
      if (!tab) return;
      select(tabs.indexOf(tab));
    });
    tablist.addEventListener("keydown", (event) => {
      const keys = {
        ArrowRight: current + 1,
        ArrowLeft: current - 1,
        Home: 0,
        End: tabs.length - 1
      };
      if (!(event.key in keys)) return;
      event.preventDefault();
      const next = (keys[event.key] + tabs.length) % tabs.length;
      select(next, { focus: true });
    });
    window.addEventListener("hashchange", () => {
      const index = indexFromHash();
      if (index >= 0) select(index, { record: false });
    });
    new ResizeObserver(placeIndicator).observe(tablist);
    const fromOption = initial == null ? -1 : tabs.findIndex((tab) => tab.dataset.tab === initial || tab.id === initial);
    const start = fromOption >= 0 ? fromOption : indexFromHash();
    panels.forEach((panel, i) => {
      panel.hidden = i !== (start >= 0 ? start : current);
    });
    current = start >= 0 ? start : current;
    markSelected(current);
    placeIndicator();
    requestAnimationFrame(() => tablist.classList.add("is-ready"));
    return {
      select: (index, options) => select(index, options),
      selectByHash: (hash) => select(tabs.findIndex((tab) => tab.dataset.hash === hash)),
      get current() {
        return current;
      }
    };
  }
  function initializeTabOverflow(root = document) {
    root.querySelectorAll(".plan-tabs").forEach((list) => {
      const update = () => {
        const max = list.scrollWidth - list.clientWidth;
        list.classList.toggle("is-scrollable-start", list.scrollLeft > 2);
        list.classList.toggle("is-scrollable-end", list.scrollLeft < max - 2);
      };
      list.addEventListener("scroll", update, { passive: true });
      new ResizeObserver(update).observe(list);
      update();
    });
  }
  function setNavigationLinkState(link, active, currentType = "page") {
    if (active) {
      link.setAttribute("aria-current", currentType);
    } else {
      link.removeAttribute("aria-current");
    }
  }
  function getPageIdentity(value, base = window.location.href) {
    try {
      const url = new URL(value, base);
      if (!["http:", "https:", "file:"].includes(
        url.protocol
      )) {
        return null;
      }
      const pathname = url.pathname.endsWith("/") ? `${url.pathname}index.html` : url.pathname;
      return `${url.protocol}//${url.host}${pathname}`;
    } catch {
      return null;
    }
  }
  var DOCK_PAGES = ["index.html", "timeline.html", "claims.html", "money.html"];
  var ICON_PATHS = {
    "index.html": '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
    "timeline.html": '<rect x="3" y="4.5" width="18" height="16.5" rx="2"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>',
    "claims.html": '<path d="M9 3.5h6v3H9z"/><path d="M9 5H6.5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1H15"/><path d="m9 13.5 2 2 4-4"/>',
    "money.html": '<circle cx="12" cy="12" r="9"/><path d="M14.8 9.3c-.5-.9-1.5-1.3-2.8-1.3-1.7 0-2.9.8-2.9 2s1.2 1.7 2.9 2 2.9.8 2.9 2-1.2 2-2.9 2c-1.3 0-2.4-.5-2.9-1.4M12 6.5V8M12 16v1.5"/>',
    more: '<circle cx="5" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.4" fill="currentColor" stroke="none"/>'
  };
  var pageFile = (link) => (link.getAttribute("href") ?? "").split(/[?#]/)[0];
  function dockIcon(key) {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[key]}</svg>`;
  }
  function dockLabel(text) {
    const label = document.createElement("span");
    label.className = "mobile-dock__label";
    label.textContent = text;
    return label;
  }
  function initializeMobileDock(sidebar = $("#sidebar")) {
    if (!sidebar || document.getElementById("mobile-dock")) return;
    const links = [...sidebar.querySelectorAll("nav a[href]")];
    const primary = DOCK_PAGES.map((page) => links.find((link) => pageFile(link) === page)).filter(Boolean);
    const rest = links.filter((link) => !primary.includes(link));
    const dock = document.createElement("nav");
    dock.id = "mobile-dock";
    dock.className = "mobile-dock";
    dock.setAttribute("aria-label", "Main Navigation");
    for (const link of primary) {
      const item = document.createElement("a");
      item.className = "mobile-dock__item";
      item.href = link.getAttribute("href");
      if (link.hasAttribute("aria-current")) item.setAttribute("aria-current", "page");
      item.insertAdjacentHTML("afterbegin", dockIcon(pageFile(link)));
      item.append(dockLabel(link.textContent.trim()));
      dock.append(item);
    }
    const sheet = document.createElement("nav");
    sheet.id = "mobile-dock-more";
    sheet.className = "mobile-dock__sheet";
    sheet.setAttribute("popover", "");
    sheet.setAttribute("aria-label", "More pages");
    for (const link of rest) sheet.append(link.cloneNode(true));
    const more = document.createElement("button");
    more.type = "button";
    more.className = "mobile-dock__item";
    more.setAttribute("popovertarget", sheet.id);
    more.insertAdjacentHTML("afterbegin", dockIcon("more"));
    more.append(dockLabel("More"));
    more.classList.toggle("is-current", rest.some((link) => link.hasAttribute("aria-current")));
    dock.append(more);
    document.body.append(dock, sheet);
  }
  function initializeActivePage(sidebar = $("#sidebar"), currentURL = window.location.href) {
    if (!sidebar) return [];
    const navigation = $("nav", sidebar);
    if (!navigation) return [];
    const currentPage = getPageIdentity(
      currentURL,
      currentURL
    );
    const links = [
      ...navigation.querySelectorAll("a[href]")
    ].filter((link) => {
      const href = link.getAttribute("href");
      return href && !href.startsWith("#");
    });
    links.forEach((link) => {
      link.classList.add("workspace-nav-link");
      const page = getPageIdentity(
        link.getAttribute("href"),
        currentURL
      );
      setNavigationLinkState(
        link,
        page !== null && page === currentPage,
        "page"
      );
    });
    return links;
  }
  var destroyAppNavigation = null;
  function initializeAppNavigation() {
    destroyAppNavigation?.();
    initializeActivePage();
    initializeMobileDock();
    let destroyed = false;
    const cleanup = () => {
      if (destroyed) return;
      destroyed = true;
      if (destroyAppNavigation === cleanup) {
        destroyAppNavigation = null;
      }
    };
    destroyAppNavigation = cleanup;
    return cleanup;
  }

  // embedded-store:embedded-data-store
  var files = /* @__PURE__ */ new Map();
  function registerData(name, text) {
    files.set(name, text);
  }
  async function embeddedFetch(url) {
    const name = String(url).split("/assets/data/").pop();
    const text = files.get(name);
    return {
      ok: text !== void 0,
      status: text === void 0 ? 404 : 200,
      json: async () => JSON.parse(text)
    };
  }

  // embedded-data:2024/military-pay.2024.json
  var military_pay_2024_default = `{"version":1,"schema":"military-pay","year":2024,"effectiveDate":"2024-01-01","source":{"title":"DoD Monthly Basic Pay Table, effective January 1, 2024 (FY24 NDAA 5.2% increase, capped)","url":"https://militarypay.defense.gov/Portals/3/Documents/ActiveDutyTables/2024%20Pay%20Table-Capped-FINAL.pdf","upToDateAsOf":"2024-01-01","verifiedDate":"2026-12-10"},"base_pay":{"unit":"USD/month","yosBrackets":[0,2,3,4,6,8,10,12,14,16,18,20,22,24,26,28,30,32,34,36,38,40],"lookupRule":"Bracket 0 covers 2 years or less of cumulative service. Otherwise use the largest bracket N where cumulative service is MORE than N years (e.g. exactly 4y0d -> bracket 3; 4y1d -> bracket 4).","gradeOrder":["E1","E2","E3","E4","E5","E6","E7","E8","E9","W1","W2","W3","W4","W5","O1E","O2E","O3E","O1","O2","O3","O4","O5","O6","O7","O8","O9","O10"],"grades":{"E1":{"0":2017.2,"2":2017.2,"3":2017.2,"4":2017.2,"6":2017.2,"8":2017.2,"10":2017.2,"12":2017.2,"14":2017.2,"16":2017.2,"18":2017.2,"20":2017.2,"22":2017.2,"24":2017.2,"26":2017.2,"28":2017.2,"30":2017.2,"32":2017.2,"34":2017.2,"36":2017.2,"38":2017.2,"40":2017.2},"E2":{"0":2261.1,"2":2261.1,"3":2261.1,"4":2261.1,"6":2261.1,"8":2261.1,"10":2261.1,"12":2261.1,"14":2261.1,"16":2261.1,"18":2261.1,"20":2261.1,"22":2261.1,"24":2261.1,"26":2261.1,"28":2261.1,"30":2261.1,"32":2261.1,"34":2261.1,"36":2261.1,"38":2261.1,"40":2261.1},"E3":{"0":2377.5,"2":2526.9,"3":2680.2,"4":2680.2,"6":2680.2,"8":2680.2,"10":2680.2,"12":2680.2,"14":2680.2,"16":2680.2,"18":2680.2,"20":2680.2,"22":2680.2,"24":2680.2,"26":2680.2,"28":2680.2,"30":2680.2,"32":2680.2,"34":2680.2,"36":2680.2,"38":2680.2,"40":2680.2},"E4":{"0":2633.7,"2":2768.4,"3":2918.4,"4":3066.3,"6":3197.4,"8":3197.4,"10":3197.4,"12":3197.4,"14":3197.4,"16":3197.4,"18":3197.4,"20":3197.4,"22":3197.4,"24":3197.4,"26":3197.4,"28":3197.4,"30":3197.4,"32":3197.4,"34":3197.4,"36":3197.4,"38":3197.4,"40":3197.4},"E5":{"0":2872.2,"2":3065.7,"3":3214.2,"4":3365.7,"6":3601.8,"8":3848.7,"10":4052.1,"12":4076.4,"14":4076.4,"16":4076.4,"18":4076.4,"20":4076.4,"22":4076.4,"24":4076.4,"26":4076.4,"28":4076.4,"30":4076.4,"32":4076.4,"34":4076.4,"36":4076.4,"38":4076.4,"40":4076.4},"E6":{"0":3135.6,"2":3450.6,"3":3603,"4":3750.9,"6":3904.8,"8":4252.5,"10":4387.8,"12":4649.7,"14":4729.8,"16":4788,"18":4856.4,"20":4856.4,"22":4856.4,"24":4856.4,"26":4856.4,"28":4856.4,"30":4856.4,"32":4856.4,"34":4856.4,"36":4856.4,"38":4856.4,"40":4856.4},"E7":{"0":3624.9,"2":3956.4,"3":4108.2,"4":4308.3,"6":4465.5,"8":4734.6,"10":4886.4,"12":5155.2,"14":5379.3,"16":5532.3,"18":5694.9,"20":5757.9,"22":5969.7,"24":6083.1,"26":6515.7,"28":6515.7,"30":6515.7,"32":6515.7,"34":6515.7,"36":6515.7,"38":6515.7,"40":6515.7},"E8":{"8":5214.9,"10":5445.6,"12":5588.4,"14":5759.4,"16":5944.5,"18":6279.3,"20":6449.1,"22":6737.4,"24":6897.3,"26":7291.2,"28":7291.2,"30":7437.3,"32":7437.3,"34":7437.3,"36":7437.3,"38":7437.3,"40":7437.3},"E9":{"10":6370.5,"12":6514.8,"14":6696.6,"16":6910.5,"18":7127.1,"20":7472.1,"22":7765.2,"24":8072.7,"26":8544,"28":8544,"30":8970.3,"32":8970.3,"34":9419.4,"36":9419.4,"38":9891.3,"40":9891.3},"W1":{"0":3739.8,"2":4143,"3":4250.7,"4":4479.6,"6":4749.9,"8":5148.3,"10":5334.3,"12":5595.3,"14":5850.9,"16":6052.2,"18":6237.6,"20":6462.9,"22":6462.9,"24":6462.9,"26":6462.9,"28":6462.9,"30":6462.9,"32":6462.9,"34":6462.9,"36":6462.9,"38":6462.9,"40":6462.9},"W2":{"0":4260.9,"2":4663.8,"3":4787.7,"4":4873.2,"6":5149.2,"8":5578.5,"10":5791.8,"12":6001.2,"14":6257.4,"16":6457.8,"18":6639,"20":6856.2,"22":6998.7,"24":7111.8,"26":7111.8,"28":7111.8,"30":7111.8,"32":7111.8,"34":7111.8,"36":7111.8,"38":7111.8,"40":7111.8},"W3":{"0":4815.6,"2":5015.7,"3":5222.1,"4":5289,"6":5504.4,"8":5928.9,"10":6370.8,"12":6579,"14":6819.9,"16":7067.4,"18":7513.8,"20":7814.7,"22":7994.7,"24":8186.1,"26":8447.1,"28":8447.1,"30":8447.1,"32":8447.1,"34":8447.1,"36":8447.1,"38":8447.1,"40":8447.1},"W4":{"0":5273.1,"2":5671.5,"3":5834.4,"4":5994.6,"6":6270.6,"8":6543.6,"10":6820.2,"12":7235.4,"14":7599.9,"16":7946.7,"18":8231.1,"20":8508.3,"22":8914.5,"24":9248.7,"26":9629.7,"28":9629.7,"30":9821.7,"32":9821.7,"34":9821.7,"36":9821.7,"38":9821.7,"40":9821.7},"W5":{"20":9375.6,"22":9851.1,"24":10205.7,"26":10597.2,"28":10597.2,"30":11128.2,"32":11128.2,"34":11683.5,"36":11683.5,"38":12269.1,"40":12269.1},"O1E":{"4":4814.7,"6":5141.1,"8":5331.3,"10":5525.7,"12":5716.5,"14":5978.1,"16":5978.1,"18":5978.1,"20":5978.1,"22":5978.1,"24":5978.1,"26":5978.1,"28":5978.1,"30":5978.1,"32":5978.1,"34":5978.1,"36":5978.1,"38":5978.1,"40":5978.1},"O2E":{"4":5978.1,"6":6100.8,"8":6294.9,"10":6622.8,"12":6876.6,"14":7065,"16":7065,"18":7065,"20":7065,"22":7065,"24":7065,"26":7065,"28":7065,"30":7065,"32":7065,"34":7065,"36":7065,"38":7065,"40":7065},"O3E":{"4":6806.1,"6":7132.8,"8":7490.7,"10":7721.7,"12":8102.1,"14":8423.4,"16":8607.9,"18":8859,"20":8859,"22":8859,"24":8859,"26":8859,"28":8859,"30":8859,"32":8859,"34":8859,"36":8859,"38":8859,"40":8859},"O1":{"0":3826.2,"2":3982.8,"3":4814.7,"4":4814.7,"6":4814.7,"8":4814.7,"10":4814.7,"12":4814.7,"14":4814.7,"16":4814.7,"18":4814.7,"20":4814.7,"22":4814.7,"24":4814.7,"26":4814.7,"28":4814.7,"30":4814.7,"32":4814.7,"34":4814.7,"36":4814.7,"38":4814.7,"40":4814.7},"O2":{"0":4408.5,"2":5020.8,"3":5782.8,"4":5978.1,"6":6100.8,"8":6100.8,"10":6100.8,"12":6100.8,"14":6100.8,"16":6100.8,"18":6100.8,"20":6100.8,"22":6100.8,"24":6100.8,"26":6100.8,"28":6100.8,"30":6100.8,"32":6100.8,"34":6100.8,"36":6100.8,"38":6100.8,"40":6100.8},"O3":{"0":5102.1,"2":5783.7,"3":6241.8,"4":6806.1,"6":7132.8,"8":7490.7,"10":7721.7,"12":8102.1,"14":8301,"16":8301,"18":8301,"20":8301,"22":8301,"24":8301,"26":8301,"28":8301,"30":8301,"32":8301,"34":8301,"36":8301,"38":8301,"40":8301},"O4":{"0":5803.2,"2":6717.3,"3":7166.4,"4":7265.4,"6":7681.5,"8":8127.9,"10":8684.1,"12":9116.1,"14":9416.7,"16":9589.5,"18":9689.1,"20":9689.1,"22":9689.1,"24":9689.1,"26":9689.1,"28":9689.1,"30":9689.1,"32":9689.1,"34":9689.1,"36":9689.1,"38":9689.1,"40":9689.1},"O5":{"0":6725.7,"2":7576.5,"3":8100.9,"4":8199.6,"6":8527.2,"8":8722.5,"10":9153,"12":9469.8,"14":9878.1,"16":10501.8,"18":10799.1,"20":11093.1,"22":11426.7,"24":11426.7,"26":11426.7,"28":11426.7,"30":11426.7,"32":11426.7,"34":11426.7,"36":11426.7,"38":11426.7,"40":11426.7},"O6":{"0":8067.9,"2":8863.2,"3":9444.9,"4":9444.9,"6":9481.2,"8":9887.4,"10":9941.4,"12":9941.4,"14":10506.3,"16":11505,"18":12091.2,"20":12677.1,"22":13010.7,"24":13348.5,"26":14002.8,"28":14002.8,"30":14282.4,"32":14282.4,"34":14282.4,"36":14282.4,"38":14282.4,"40":14282.4},"O7":{"0":10638.9,"2":11133,"3":11361.9,"4":11544,"6":11872.8,"8":12198.3,"10":12574.2,"12":12948.9,"14":13325.4,"16":14506.5,"18":15504.3,"20":15504.3,"22":15504.3,"24":15504.3,"26":15584.1,"28":15584.1,"30":15895.8,"32":15895.8,"34":15895.8,"36":15895.8,"38":15895.8,"40":15895.8},"O8":{"0":12803.7,"2":13223.7,"3":13501.8,"4":13579.2,"6":13926.9,"8":14506.5,"10":14641.8,"12":15192.6,"14":15351.3,"16":15825.9,"18":16512.9,"20":17145.6,"22":17568.6,"24":17568.6,"26":17568.6,"28":17568.6,"30":18008.4,"32":18008.4,"34":18458.1,"36":18458.1,"38":18458.1,"40":18458.1},"O9":{"20":18096,"22":18357.3,"24":18491.7,"26":18491.7,"28":18491.7,"30":18491.7,"32":18491.7,"34":18491.7,"36":18491.7,"38":18491.7,"40":18491.7},"O10":{"20":18491.7,"22":18491.7,"24":18491.7,"26":18491.7,"28":18491.7,"30":18491.7,"32":18491.7,"34":18491.7,"36":18491.7,"38":18491.7,"40":18491.7}},"specialRates":{"E1_UNDER_4_MONTHS":{"monthly":1865.1,"note":"E-1 with less than 4 months of active duty (DFAS Enlisted Note 5)."},"SENIOR_ENLISTED_ADVISOR":{"monthly":10294.8,"note":"E-9 serving as SEAC, MCPON, SMA, CMSAF, SMMC, CMSSF, MCPOCG, or SEA to the CNGB, regardless of years of service (DFAS Enlisted Notes 2-3)."},"CADET_MIDSHIPMAN":{"monthly":1339.5,"note":"Service academy cadets/midshipmen and ROTC members (DFAS Officer Note 1)."}},"limits":{"O7_TO_O10":{"monthly":18491.7,"basis":"Executive Schedule Level II","note":"Level II of the Executive Schedule during 2024, as printed on the DoD table. Already applied in the table values."},"O6_AND_BELOW":{"monthly":15000,"basis":"Executive Schedule Level V","note":"Level V of the Executive Schedule in effect during 2024, as printed on the DoD table ($15,000.00). Not binding: the highest O-6 rate is 14,282.40."}},"notes":["A missing bracket key means the grade has no rate at that service level (e.g. E-9 below 10 years).","O-1E to O-3E apply to commissioned officers with more than 4 years of active enlisted and/or warrant officer service.","All grades transcribed from the official DoD 2024 Pay Table (capped). The Senior Enlisted Advisor rate is the table's M/S figure; the cadet rate is its Cadet figure.","The Executive Schedule increase for 2024 was limited to 4.6 percent by the Ethics Reform Act (DoD table note)."],"sources":{"all":"https://militarypay.defense.gov/Portals/3/Documents/ActiveDutyTables/2024%20Pay%20Table-Capped-FINAL.pdf","release":"https://www.dfas.mil/Pressroom/dfasnews/Release20240101"}},"bas":{"unit":"USD/month","enlisted":460.25,"officer":316.98,"basII":920.5,"notes":["Warrant officers receive the officer rate.","BAS II applies only to enlisted members in single government quarters without adequate food storage/preparation when no government mess is available, and must be authorized by the Secretary concerned.","2024 BAS rates are not on the pay table PDF. They are the DFAS 2024 rates; 2024 x 1.012 equals the 2025 rates to the cent."],"source":"https://www.dfas.mil/MilitaryMembers/payentitlements/Pay-Tables/bas/"},"bah":{"unit":"USD/month","ratesFile":"bah-rates.2024.json","zipMapFile":"bah-zip-map.2024.json","notes":["BAH is based on the permanent duty station ZIP code, not the home address.","Rate protection: members already at a location keep the prior year's rate if the new rate is lower."]}}`;

  // embedded-data:2025/military-pay.2025.json
  var military_pay_2025_default = `{"version":1,"schema":"military-pay","year":2025,"effectiveDate":"2025-01-01","source":{"title":"Military Monthly Basic Pay, effective January 1, 2025 (4.5% increase); MilitaryPay.com reproduction of the DFAS table","url":"https://www.dfas.mil/MilitaryMembers/payentitlements/Pay-Tables/","upToDateAsOf":"2025-01-01","verifiedDate":"2026-12-10"},"base_pay":{"unit":"USD/month","yosBrackets":[0,2,3,4,6,8,10,12,14,16,18,20,22,24,26,28,30,32,34,36,38,40],"lookupRule":"Bracket 0 covers 2 years or less of cumulative service. Otherwise use the largest bracket N where cumulative service is MORE than N years (e.g. exactly 4y0d -> bracket 3; 4y1d -> bracket 4).","gradeOrder":["E1","E2","E3","E4","E5","E6","E7","E8","E9","W1","W2","W3","W4","W5","O1E","O2E","O3E","O1","O2","O3","O4","O5","O6","O7","O8","O9","O10"],"grades":{"E1":{"0":2108.1,"2":2108.1,"3":2108.1,"4":2108.1,"6":2108.1,"8":2108.1,"10":2108.1,"12":2108.1,"14":2108.1,"16":2108.1,"18":2108.1,"20":2108.1,"22":2108.1,"24":2108.1,"26":2108.1,"28":2108.1,"30":2108.1,"32":2108.1,"34":2108.1,"36":2108.1,"38":2108.1,"40":2108.1},"E2":{"0":2362.8,"2":2362.8,"3":2362.8,"4":2362.8,"6":2362.8,"8":2362.8,"10":2362.8,"12":2362.8,"14":2362.8,"16":2362.8,"18":2362.8,"20":2362.8,"22":2362.8,"24":2362.8,"26":2362.8,"28":2362.8,"30":2362.8,"32":2362.8,"34":2362.8,"36":2362.8,"38":2362.8,"40":2362.8},"E3":{"0":2484.6,"2":2640.6,"3":2800.8,"4":2800.8,"6":2800.8,"8":2800.8,"10":2800.8,"12":2800.8,"14":2800.8,"16":2800.8,"18":2800.8,"20":2800.8,"22":2800.8,"24":2800.8,"26":2800.8,"28":2800.8,"30":2800.8,"32":2800.8,"34":2800.8,"36":2800.8,"38":2800.8,"40":2800.8},"E4":{"0":2752.2,"2":2892.9,"3":3049.8,"4":3204.3,"6":3341.4,"8":3341.4,"10":3341.4,"12":3341.4,"14":3341.4,"16":3341.4,"18":3341.4,"20":3341.4,"22":3341.4,"24":3341.4,"26":3341.4,"28":3341.4,"30":3341.4,"32":3341.4,"34":3341.4,"36":3341.4,"38":3341.4,"40":3341.4},"E5":{"0":3001.5,"2":3203.7,"3":3358.8,"4":3517.2,"6":3763.8,"8":4021.8,"10":4234.5,"12":4259.7,"14":4259.7,"16":4259.7,"18":4259.7,"20":4259.7,"22":4259.7,"24":4259.7,"26":4259.7,"28":4259.7,"30":4259.7,"32":4259.7,"34":4259.7,"36":4259.7,"38":4259.7,"40":4259.7},"E6":{"0":3276.6,"2":3606,"3":3765,"4":3919.8,"6":4080.6,"8":4443.9,"10":4585.2,"12":4858.8,"14":4942.5,"16":5003.4,"18":5074.8,"20":5074.8,"22":5074.8,"24":5074.8,"26":5074.8,"28":5074.8,"30":5074.8,"32":5074.8,"34":5074.8,"36":5074.8,"38":5074.8,"40":5074.8},"E7":{"0":3788.1,"2":4134.3,"3":4293,"4":4502.1,"6":4666.5,"8":4947.6,"10":5106.3,"12":5387.1,"14":5621.4,"16":5781.3,"18":5951.1,"20":6017.1,"22":6238.2,"24":6356.7,"26":6808.8,"28":6808.8,"30":6808.8,"32":6808.8,"34":6808.8,"36":6808.8,"38":6808.8,"40":6808.8},"E8":{"8":5449.5,"10":5690.7,"12":5839.8,"14":6018.6,"16":6212.1,"18":6561.9,"20":6739.2,"22":7040.7,"24":7207.8,"26":7619.4,"28":7619.4,"30":7772.1,"32":7772.1,"34":7772.1,"36":7772.1,"38":7772.1,"40":7772.1},"E9":{"10":6657.3,"12":6807.9,"14":6997.8,"16":7221.6,"18":7447.8,"20":7808.4,"22":8114.7,"24":8436,"26":8928.6,"28":8928.6,"30":9374.1,"32":9374.1,"34":9843.3,"36":9843.3,"38":10336.4,"40":10336.4},"W1":{"0":3908.1,"2":4329.3,"3":4442.1,"4":4681.2,"6":4963.5,"8":5379.9,"10":5574.3,"12":5847,"14":6114.3,"16":6324.6,"18":6518.4,"20":6753.6,"22":6753.6,"24":6753.6,"26":6753.6,"28":6753.6,"30":6753.6,"32":6753.6,"34":6753.6,"36":6753.6,"38":6753.6,"40":6753.6},"W2":{"0":4452.6,"2":4873.8,"3":5003.1,"4":5092.5,"6":5380.8,"8":5829.6,"10":6052.5,"12":6271.2,"14":6539.1,"16":6748.5,"18":6937.8,"20":7164.6,"22":7313.7,"24":7431.9,"26":7431.9,"28":7431.9,"30":7431.9,"32":7431.9,"34":7431.9,"36":7431.9,"38":7431.9,"40":7431.9},"W3":{"0":5032.2,"2":5241.3,"3":5457,"4":5526.9,"6":5752.2,"8":6195.6,"10":6657.6,"12":6875.1,"14":7126.8,"16":7385.4,"18":7851.9,"20":8166.3,"22":8354.4,"24":8554.5,"26":8827.2,"28":8827.2,"30":8827.2,"32":8827.2,"34":8827.2,"36":8827.2,"38":8827.2,"40":8827.2},"W4":{"0":5510.4,"2":5926.8,"3":6096.9,"4":6264.3,"6":6552.9,"8":6838.2,"10":7127.1,"12":7560.9,"14":7941.9,"16":8304.3,"18":8601.6,"20":8891.1,"22":9315.6,"24":9664.8,"26":10062.9,"28":10062.9,"30":10263.6,"32":10263.6,"34":10263.6,"36":10263.6,"38":10263.6,"40":10263.6},"W5":{"20":9797.4,"22":10294.5,"24":10665,"26":11074.2,"28":11074.2,"30":11628.9,"32":11628.9,"34":12209.4,"36":12209.4,"38":12821.2,"40":12821.2},"O1E":{"4":5031.3,"6":5372.4,"8":5571.3,"10":5774.4,"12":5973.6,"14":6247.2,"16":6247.2,"18":6247.2,"20":6247.2,"22":6247.2,"24":6247.2,"26":6247.2,"28":6247.2,"30":6247.2,"32":6247.2,"34":6247.2,"36":6247.2,"38":6247.2,"40":6247.2},"O2E":{"4":6247.2,"6":6375.3,"8":6578.1,"10":6920.7,"12":7185.9,"14":7383,"16":7383,"18":7383,"20":7383,"22":7383,"24":7383,"26":7383,"28":7383,"30":7383,"32":7383,"34":7383,"36":7383,"38":7383,"40":7383},"O3E":{"4":7112.4,"6":7453.8,"8":7827.9,"10":8069.1,"12":8466.6,"14":8802.6,"16":8995.2,"18":9257.7,"20":9257.7,"22":9257.7,"24":9257.7,"26":9257.7,"28":9257.7,"30":9257.7,"32":9257.7,"34":9257.7,"36":9257.7,"38":9257.7,"40":9257.7},"O1":{"0":3998.4,"2":4161.9,"3":5031.3,"4":5031.3,"6":5031.3,"8":5031.3,"10":5031.3,"12":5031.3,"14":5031.3,"16":5031.3,"18":5031.3,"20":5031.3,"22":5031.3,"24":5031.3,"26":5031.3,"28":5031.3,"30":5031.3,"32":5031.3,"34":5031.3,"36":5031.3,"38":5031.3,"40":5031.3},"O2":{"0":4606.8,"2":5246.7,"3":6042.9,"4":6247.2,"6":6375.3,"8":6375.3,"10":6375.3,"12":6375.3,"14":6375.3,"16":6375.3,"18":6375.3,"20":6375.3,"22":6375.3,"24":6375.3,"26":6375.3,"28":6375.3,"30":6375.3,"32":6375.3,"34":6375.3,"36":6375.3,"38":6375.3,"40":6375.3},"O3":{"0":5331.6,"2":6044.1,"3":6522.6,"4":7112.4,"6":7453.8,"8":7827.9,"10":8069.1,"12":8466.6,"14":8674.5,"16":8674.5,"18":8674.5,"20":8674.5,"22":8674.5,"24":8674.5,"26":8674.5,"28":8674.5,"30":8674.5,"32":8674.5,"34":8674.5,"36":8674.5,"38":8674.5,"40":8674.5},"O4":{"0":6064.2,"2":7019.7,"3":7488.9,"4":7592.4,"6":8027.1,"8":8493.6,"10":9075,"12":9526.2,"14":9840.6,"16":10020.9,"18":10125,"20":10125,"22":10125,"24":10125,"26":10125,"28":10125,"30":10125,"32":10125,"34":10125,"36":10125,"38":10125,"40":10125},"O5":{"0":7028.4,"2":7917.3,"3":8465.4,"4":8568.6,"6":8910.9,"8":9114.9,"10":9564.9,"12":9895.8,"14":10322.7,"16":10974.3,"18":11285.1,"20":11592.3,"22":11940.9,"24":11940.9,"26":11940.9,"28":11940.9,"30":11940.9,"32":11940.9,"34":11940.9,"36":11940.9,"38":11940.9,"40":11940.9},"O6":{"0":8430.9,"2":9261.9,"3":9870,"4":9870,"6":9907.8,"8":10332.3,"10":10388.7,"12":10388.7,"14":10979.1,"16":12022.8,"18":12635.4,"20":13247.7,"22":13596.3,"24":13949.1,"26":14632.8,"28":14632.8,"30":14925,"32":14925,"34":14925,"36":14925,"38":14925,"40":14925},"O7":{"0":11117.7,"2":11634,"3":11873.1,"4":12063.6,"6":12407.1,"8":12747.3,"10":13140,"12":13531.5,"14":13925.1,"16":15159.3,"18":16202.1,"20":16202.1,"22":16202.1,"24":16202.1,"26":16285.5,"28":16285.5,"30":16611,"32":16611,"34":16611,"36":16611,"38":16611,"40":16611},"O8":{"0":13380,"2":13818.9,"3":14109.3,"4":14190.3,"6":14553.6,"8":15159.3,"10":15300.6,"12":15876.3,"14":16042.2,"16":16538.1,"18":17256,"20":17917.2,"22":18359.1,"24":18359.1,"26":18359.1,"28":18359.1,"30":18808.2,"32":18808.2,"34":18808.2,"36":18808.2,"38":18808.2,"40":18808.2},"O9":{"20":18808.2,"22":18808.2,"24":18808.2,"26":18808.2,"28":18808.2,"30":18808.2,"32":18808.2,"34":18808.2,"36":18808.2,"38":18808.2,"40":18808.2},"O10":{"20":18808.2,"22":18808.2,"24":18808.2,"26":18808.2,"28":18808.2,"30":18808.2,"32":18808.2,"34":18808.2,"36":18808.2,"38":18808.2,"40":18808.2}},"specialRates":{"E1_UNDER_4_MONTHS":{"monthly":1949.1,"note":"E-1 with less than 4 months of active duty (DFAS Enlisted Note 5)."},"SENIOR_ENLISTED_ADVISOR":{"monthly":10758.1,"note":"E-9 serving as SEAC, MCPON, SMA, CMSAF, SMMC, CMSSF, MCPOCG, or SEA to the CNGB, regardless of years of service (DFAS Enlisted Notes 2-3)."},"CADET_MIDSHIPMAN":{"monthly":1399.7,"note":"Service academy cadets/midshipmen and ROTC members (DFAS Officer Note 1)."}},"limits":{"O7_TO_O10":{"monthly":18808.2,"basis":"Executive Schedule Level II","note":"Level II of the Executive Schedule, the capped O-9/O-10 rate on the 2025 chart. Already applied in the table values."},"O6_AND_BELOW":{"monthly":14925,"basis":"Executive Schedule Level V","note":"The Level V figure is not on the source chart. This is the highest O-6 rate (over 30), which the cap does not reduce."}},"notes":["A missing bracket key means the grade has no rate at that service level (e.g. E-9 below 10 years).","O-1E to O-3E apply to commissioned officers with more than 4 years of active enlisted and/or warrant officer service.","Grades are the January 1, 2025 table from the MilitaryPay.com '2025 Military Pay Chart' (not an official DoD document). Every row matches the official 2024 table x 1.045 within $0.20.","NOT INCLUDED: the April 1, 2025 table (FY25 NDAA), which raised E-1 to E-4 by a further 10% and, judging by the 2026 table, also raised E-5 below 10 years. April-December 2025 pay for those grades is understated here.","The chart stops at 'over 30'. Over 32 to over 40 copy the over-30 rate wherever the official 2024 and 2026 rows are flat from 30 to 40.","ESTIMATED (not on any source read): E9 over 34: 9843.30 (2024 x 1.045 = 9843.27; 2026 / 1.038 = 9843.35); E9 over 38: 10336.40 (2024 x 1.045 = 10336.41; 2026 / 1.038 = 10336.42); W5 over 34: 12209.40 (2024 x 1.045 = 12209.26; 2026 / 1.038 = 12209.54); W5 over 38: 12821.20 (2024 x 1.045 = 12821.21; 2026 / 1.038 = 12821.10).","ESTIMATED: the Senior Enlisted Advisor rate (10758.10; 2024 x 1.045 = 10758.07, 2026 / 1.038 = 10758.09) and the cadet rate (1399.70; 1399.78 / 1399.71) are not on the chart."],"sources":{"all":"D:/Programs/Web/Retirement-Planner/Documentation/work/2025 Military Pay Chart.pdf (MilitaryPay.com)","official":"https://www.dfas.mil/MilitaryMembers/payentitlements/Pay-Tables/"}},"bas":{"unit":"USD/month","enlisted":465.77,"officer":320.78,"basII":931.54,"notes":["Warrant officers receive the officer rate.","BAS II applies only to enlisted members in single government quarters without adequate food storage/preparation when no government mess is available, and must be authorized by the Secretary concerned.","2025 BAS rates are not on the pay chart. They are the DFAS 2025 rates; 2025 x 1.024 equals the 2026 rates to the cent."],"source":"https://www.dfas.mil/MilitaryMembers/payentitlements/Pay-Tables/bas/"},"bah":{"unit":"USD/month","ratesFile":"bah-rates.2025.json","zipMapFile":"bah-zip-map.2025.json","notes":["BAH is based on the permanent duty station ZIP code, not the home address.","Rate protection: members already at a location keep the prior year's rate if the new rate is lower."]}}`;

  // embedded-data:2026/military-pay.2026.json
  var military_pay_2026_default = `{"version":1,"schema":"military-pay","year":2026,"effectiveDate":"2026-01-01","source":{"title":"DFAS Military Pay Tables, effective January 1, 2026 (DoD FMR Vol. 7A, Ch. 1)","url":"https://www.dfas.mil/MilitaryMembers/payentitlements/Pay-Tables/","upToDateAsOf":"2026-01-12","verifiedDate":"2026-12-02"},"base_pay":{"unit":"USD/month","yosBrackets":[0,2,3,4,6,8,10,12,14,16,18,20,22,24,26,28,30,32,34,36,38,40],"lookupRule":"Bracket 0 covers 2 years or less of cumulative service. Otherwise use the largest bracket N where cumulative service is MORE than N years (e.g. exactly 4y0d -> bracket 3; 4y1d -> bracket 4).","gradeOrder":["E1","E2","E3","E4","E5","E6","E7","E8","E9","W1","W2","W3","W4","W5","O1E","O2E","O3E","O1","O2","O3","O4","O5","O6","O7","O8","O9","O10"],"grades":{"E1":{"0":2407.2,"2":2407.2,"3":2407.2,"4":2407.2,"6":2407.2,"8":2407.2,"10":2407.2,"12":2407.2,"14":2407.2,"16":2407.2,"18":2407.2,"20":2407.2,"22":2407.2,"24":2407.2,"26":2407.2,"28":2407.2,"30":2407.2,"32":2407.2,"34":2407.2,"36":2407.2,"38":2407.2,"40":2407.2},"E2":{"0":2697.9,"2":2697.9,"3":2697.9,"4":2697.9,"6":2697.9,"8":2697.9,"10":2697.9,"12":2697.9,"14":2697.9,"16":2697.9,"18":2697.9,"20":2697.9,"22":2697.9,"24":2697.9,"26":2697.9,"28":2697.9,"30":2697.9,"32":2697.9,"34":2697.9,"36":2697.9,"38":2697.9,"40":2697.9},"E3":{"0":2836.8,"2":3015,"3":3198,"4":3198,"6":3198,"8":3198,"10":3198,"12":3198,"14":3198,"16":3198,"18":3198,"20":3198,"22":3198,"24":3198,"26":3198,"28":3198,"30":3198,"32":3198,"34":3198,"36":3198,"38":3198,"40":3198},"E4":{"0":3142.2,"2":3303,"3":3482.4,"4":3658.5,"6":3815.4,"8":3815.4,"10":3815.4,"12":3815.4,"14":3815.4,"16":3815.4,"18":3815.4,"20":3815.4,"22":3815.4,"24":3815.4,"26":3815.4,"28":3815.4,"30":3815.4,"32":3815.4,"34":3815.4,"36":3815.4,"38":3815.4,"40":3815.4},"E5":{"0":3342.9,"2":3598.2,"3":3775.8,"4":3946.8,"6":4110,"8":4299.9,"10":4395.3,"12":4421.7,"14":4421.7,"16":4421.7,"18":4421.7,"20":4421.7,"22":4421.7,"24":4421.7,"26":4421.7,"28":4421.7,"30":4421.7,"32":4421.7,"34":4421.7,"36":4421.7,"38":4421.7,"40":4421.7},"E6":{"0":3401.1,"2":3743.1,"3":3908.1,"4":4068.9,"6":4235.7,"8":4612.8,"10":4759.5,"12":5043.3,"14":5130.3,"16":5193.6,"18":5267.7,"20":5267.7,"22":5267.7,"24":5267.7,"26":5267.7,"28":5267.7,"30":5267.7,"32":5267.7,"34":5267.7,"36":5267.7,"38":5267.7,"40":5267.7},"E7":{"0":3932.1,"2":4291.5,"3":4456.2,"4":4673.1,"6":4843.8,"8":5135.7,"10":5300.4,"12":5591.7,"14":5835,"16":6000.9,"18":6177.3,"20":6245.7,"22":6475.2,"24":6598.2,"26":7067.4,"28":7067.4,"30":7067.4,"32":7067.4,"34":7067.4,"36":7067.4,"38":7067.4,"40":7067.4},"E8":{"8":5656.5,"10":5907,"12":6061.8,"14":6247.2,"16":6448.2,"18":6811.2,"20":6995.4,"22":7308.3,"24":7481.7,"26":7908.9,"28":7908.9,"30":8067.3,"32":8067.3,"34":8067.3,"36":8067.3,"38":8067.3,"40":8067.3},"E9":{"10":6910.2,"12":7066.5,"14":7263.6,"16":7496.1,"18":7730.7,"20":8105.1,"22":8423.1,"24":8756.7,"26":9267.9,"28":9267.9,"30":9730.2,"32":9730.2,"34":10217.4,"36":10217.4,"38":10729.2,"40":10729.2},"W1":{"0":4056.6,"2":4493.7,"3":4611,"4":4859.1,"6":5152.2,"8":5584.2,"10":5786.1,"12":6069.3,"14":6346.5,"16":6564.9,"18":6766.2,"20":7010.1,"22":7010.1,"24":7010.1,"26":7010.1,"28":7010.1,"30":7010.1,"32":7010.1,"34":7010.1,"36":7010.1,"38":7010.1,"40":7010.1},"W2":{"0":4621.8,"2":5058.9,"3":5193.3,"4":5286,"6":5585.4,"8":6051,"10":6282.6,"12":6509.4,"14":6787.5,"16":7005,"18":7201.5,"20":7437,"22":7591.5,"24":7714.2,"26":7714.2,"28":7714.2,"30":7714.2,"32":7714.2,"34":7714.2,"36":7714.2,"38":7714.2,"40":7714.2},"W3":{"0":5223.3,"2":5440.5,"3":5664.3,"4":5736.9,"6":5970.9,"8":6431.1,"10":6910.5,"12":7136.4,"14":7397.7,"16":7665.9,"18":8150.4,"20":8476.5,"22":8671.8,"24":8879.7,"26":9162.6,"28":9162.6,"30":9162.6,"32":9162.6,"34":9162.6,"36":9162.6,"38":9162.6,"40":9162.6},"W4":{"0":5719.8,"2":6152.1,"3":6328.5,"4":6502.2,"6":6801.9,"8":7098,"10":7398,"12":7848.3,"14":8243.7,"16":8619.9,"18":8928.6,"20":9228.9,"22":9669.6,"24":10032,"26":10445.4,"28":10445.4,"30":10653.6,"32":10653.6,"34":10653.6,"36":10653.6,"38":10653.6,"40":10653.6},"W5":{"20":10169.7,"22":10685.7,"24":11070.3,"26":11495.1,"28":11495.1,"30":12070.8,"32":12070.8,"34":12673.5,"36":12673.5,"38":13308.3,"40":13308.3},"O1E":{"4":5222.4,"6":5576.7,"8":5783.1,"10":5993.7,"12":6200.7,"14":6484.5,"16":6484.5,"18":6484.5,"20":6484.5,"22":6484.5,"24":6484.5,"26":6484.5,"28":6484.5,"30":6484.5,"32":6484.5,"34":6484.5,"36":6484.5,"38":6484.5,"40":6484.5},"O2E":{"4":6484.5,"6":6617.7,"8":6828,"10":7183.8,"12":7458.9,"14":7663.5,"16":7663.5,"18":7663.5,"20":7663.5,"22":7663.5,"24":7663.5,"26":7663.5,"28":7663.5,"30":7663.5,"32":7663.5,"34":7663.5,"36":7663.5,"38":7663.5,"40":7663.5},"O3E":{"4":7382.7,"6":7737,"8":8125.5,"10":8375.7,"12":8788.2,"14":9137.1,"16":9336.9,"18":9609.6,"20":9609.6,"22":9609.6,"24":9609.6,"26":9609.6,"28":9609.6,"30":9609.6,"32":9609.6,"34":9609.6,"36":9609.6,"38":9609.6,"40":9609.6},"O1":{"0":4150.2,"2":4320,"3":5222.4,"4":5222.4,"6":5222.4,"8":5222.4,"10":5222.4,"12":5222.4,"14":5222.4,"16":5222.4,"18":5222.4,"20":5222.4,"22":5222.4,"24":5222.4,"26":5222.4,"28":5222.4,"30":5222.4,"32":5222.4,"34":5222.4,"36":5222.4,"38":5222.4,"40":5222.4},"O2":{"0":4782,"2":5446.2,"3":6272.4,"4":6484.5,"6":6617.7,"8":6617.7,"10":6617.7,"12":6617.7,"14":6617.7,"16":6617.7,"18":6617.7,"20":6617.7,"22":6617.7,"24":6617.7,"26":6617.7,"28":6617.7,"30":6617.7,"32":6617.7,"34":6617.7,"36":6617.7,"38":6617.7,"40":6617.7},"O3":{"0":5534.1,"2":6273.9,"3":6770.4,"4":7382.7,"6":7737,"8":8125.5,"10":8375.7,"12":8788.2,"14":9004.2,"16":9004.2,"18":9004.2,"20":9004.2,"22":9004.2,"24":9004.2,"26":9004.2,"28":9004.2,"30":9004.2,"32":9004.2,"34":9004.2,"36":9004.2,"38":9004.2,"40":9004.2},"O4":{"0":6294.6,"2":7286.4,"3":7773.6,"4":7881,"6":8332.2,"8":8816.4,"10":9420,"12":9888.3,"14":10214.4,"16":10401.6,"18":10509.9,"20":10509.9,"22":10509.9,"24":10509.9,"26":10509.9,"28":10509.9,"30":10509.9,"32":10509.9,"34":10509.9,"36":10509.9,"38":10509.9,"40":10509.9},"O5":{"0":7295.4,"2":8218.2,"3":8787,"4":8894.1,"6":9249.6,"8":9461.4,"10":9928.5,"12":10271.7,"14":10715.1,"16":11391.3,"18":11713.8,"20":12032.7,"22":12394.8,"24":12394.8,"26":12394.8,"28":12394.8,"30":12394.8,"32":12394.8,"34":12394.8,"36":12394.8,"38":12394.8,"40":12394.8},"O6":{"0":8751.3,"2":9613.8,"3":10245,"4":10245,"6":10284.3,"8":10725,"10":10783.5,"12":10783.5,"14":11396.4,"16":12479.7,"18":13115.4,"20":13751.1,"22":14112.9,"24":14479.2,"26":15188.7,"28":15188.7,"30":15408.3,"32":15408.3,"34":15408.3,"36":15408.3,"38":15408.3,"40":15408.3},"O7":{"0":11540.1,"2":12076.2,"3":12324.3,"4":12522,"6":12878.7,"8":13231.8,"10":13639.2,"12":14045.7,"14":14454.3,"16":15735.3,"18":16817.7,"20":16817.7,"22":16817.7,"24":16817.7,"26":16904.4,"28":16904.4,"30":17242.2,"32":17242.2,"34":17242.2,"36":17242.2,"38":17242.2,"40":17242.2},"O8":{"0":13888.5,"2":14343.9,"3":14645.4,"4":14729.4,"6":15106.5,"8":15735.3,"10":15882,"12":16479.6,"14":16651.8,"16":17166.6,"18":17911.8,"20":18598.2,"22":18999.9,"24":18999.9,"26":18999.9,"28":18999.9,"30":18999.9,"32":18999.9,"34":18999.9,"36":18999.9,"38":18999.9,"40":18999.9},"O9":{"20":18999.9,"22":18999.9,"24":18999.9,"26":18999.9,"28":18999.9,"30":18999.9,"32":18999.9,"34":18999.9,"36":18999.9,"38":18999.9,"40":18999.9},"O10":{"20":18999.9,"22":18999.9,"24":18999.9,"26":18999.9,"28":18999.9,"30":18999.9,"32":18999.9,"34":18999.9,"36":18999.9,"38":18999.9,"40":18999.9}},"specialRates":{"E1_UNDER_4_MONTHS":{"monthly":2225.7,"note":"E-1 with less than 4 months of active duty (DFAS Enlisted Note 5)."},"SENIOR_ENLISTED_ADVISOR":{"monthly":11166.9,"note":"E-9 serving as SEAC, MCPON, SMA, CMSAF, SMMC, CMSSF, MCPOCG, or SEA to the CNGB, regardless of years of service (DFAS Enlisted Notes 2-3)."},"CADET_MIDSHIPMAN":{"monthly":1452.9,"note":"Service academy cadets/midshipmen and ROTC members (DFAS Officer Note 1)."}},"limits":{"O7_TO_O10":{"monthly":18999.9,"basis":"Executive Schedule Level II","note":"Already applied in the table values."},"O6_AND_BELOW":{"monthly":15408.3,"basis":"Executive Schedule Level V","note":"Already applied in the table values."}},"notes":["A missing bracket key means the grade has no rate at that service level (e.g. E-9 below 10 years).","O-1E to O-3E apply to commissioned officers with more than 4 years of active enlisted and/or warrant officer service.","Warrant officer rates were taken from the Alaska DMVA reproduction of the 2026 DFAS table and verified cell-by-cell against the 2025 DFAS table x 1.038."],"sources":{"enlisted":"https://www.dfas.mil/MilitaryMembers/payentitlements/Pay-Tables/Basic-Pay/EM/","officer":"https://www.dfas.mil/MilitaryMembers/payentitlements/Pay-Tables/Basic-Pay/CO/","officerPriorEnlisted":"https://www.dfas.mil/MilitaryMembers/payentitlements/Pay-Tables/Basic-Pay/CO_FE/","warrant":"https://dmva.alaska.gov/media/0bun1bmx/2026-state-active-duty-memo.pdf"}},"bas":{"unit":"USD/month","enlisted":476.95,"officer":328.48,"basII":953.9,"notes":["Warrant officers receive the officer rate.","BAS II applies only to enlisted members in single government quarters without adequate food storage/preparation when no government mess is available, and must be authorized by the Secretary concerned."],"source":"https://www.dfas.mil/MilitaryMembers/payentitlements/Pay-Tables/bas/"},"bah":{"unit":"USD/month","ratesFile":"bah-rates.2026.json","zipMapFile":"bah-zip-map.2026.json","notes":["BAH is based on the permanent duty station ZIP code, not the home address.","Rate protection: members already at a location keep the prior year's rate if the new rate is lower."]}}`;

  // embedded-data:2027/military-pay.2027.json
  var military_pay_2027_default = `{"version":1,"schema":"military-pay","year":2027,"effectiveDate":"2027-01-01","status":"projected","source":{"title":"PROJECTED 2027 basic pay: the 2026 DFAS table raised by the President's 2027 alternative pay plan (House Document 119-189), which takes effect January 1, 2027 unless Congress enacts a different raise: 7% for E-1 to E-5, 6% for E-6 to O-3 (warrant officers included) and 5% for O-4 and up. The FY2027 NDAA (H.R. 11244), not passed as of December 17, 2026, would cap the raise at 6% (5% for O-4 and up). Replace with the DFAS 2027 tables when they are published.","url":"https://www.dfas.mil/MilitaryMembers/payentitlements/Pay-Tables/","upToDateAsOf":"2026-12-17","verifiedDate":"2026-12-17","planUrl":"https://www.govinfo.gov/content/pkg/CDOC-119hdoc189/html/CDOC-119hdoc189.htm"},"base_pay":{"unit":"USD/month","yosBrackets":[0,2,3,4,6,8,10,12,14,16,18,20,22,24,26,28,30,32,34,36,38,40],"lookupRule":"Bracket 0 covers 2 years or less of cumulative service. Otherwise use the largest bracket N where cumulative service is MORE than N years (e.g. exactly 4y0d -> bracket 3; 4y1d -> bracket 4).","gradeOrder":["E1","E2","E3","E4","E5","E6","E7","E8","E9","W1","W2","W3","W4","W5","O1E","O2E","O3E","O1","O2","O3","O4","O5","O6","O7","O8","O9","O10"],"grades":{"E1":{"0":2575.7,"2":2575.7,"3":2575.7,"4":2575.7,"6":2575.7,"8":2575.7,"10":2575.7,"12":2575.7,"14":2575.7,"16":2575.7,"18":2575.7,"20":2575.7,"22":2575.7,"24":2575.7,"26":2575.7,"28":2575.7,"30":2575.7,"32":2575.7,"34":2575.7,"36":2575.7,"38":2575.7,"40":2575.7},"E2":{"0":2886.8,"2":2886.8,"3":2886.8,"4":2886.8,"6":2886.8,"8":2886.8,"10":2886.8,"12":2886.8,"14":2886.8,"16":2886.8,"18":2886.8,"20":2886.8,"22":2886.8,"24":2886.8,"26":2886.8,"28":2886.8,"30":2886.8,"32":2886.8,"34":2886.8,"36":2886.8,"38":2886.8,"40":2886.8},"E3":{"0":3035.4,"2":3226.1,"3":3421.9,"4":3421.9,"6":3421.9,"8":3421.9,"10":3421.9,"12":3421.9,"14":3421.9,"16":3421.9,"18":3421.9,"20":3421.9,"22":3421.9,"24":3421.9,"26":3421.9,"28":3421.9,"30":3421.9,"32":3421.9,"34":3421.9,"36":3421.9,"38":3421.9,"40":3421.9},"E4":{"0":3362.2,"2":3534.2,"3":3726.2,"4":3914.6,"6":4082.5,"8":4082.5,"10":4082.5,"12":4082.5,"14":4082.5,"16":4082.5,"18":4082.5,"20":4082.5,"22":4082.5,"24":4082.5,"26":4082.5,"28":4082.5,"30":4082.5,"32":4082.5,"34":4082.5,"36":4082.5,"38":4082.5,"40":4082.5},"E5":{"0":3576.9,"2":3850.1,"3":4040.1,"4":4223.1,"6":4397.7,"8":4600.9,"10":4703,"12":4731.2,"14":4731.2,"16":4731.2,"18":4731.2,"20":4731.2,"22":4731.2,"24":4731.2,"26":4731.2,"28":4731.2,"30":4731.2,"32":4731.2,"34":4731.2,"36":4731.2,"38":4731.2,"40":4731.2},"E6":{"0":3605.2,"2":3967.7,"3":4142.6,"4":4313,"6":4489.8,"8":4889.6,"10":5045.1,"12":5345.9,"14":5438.1,"16":5505.2,"18":5583.8,"20":5583.8,"22":5583.8,"24":5583.8,"26":5583.8,"28":5583.8,"30":5583.8,"32":5583.8,"34":5583.8,"36":5583.8,"38":5583.8,"40":5583.8},"E7":{"0":4168,"2":4549,"3":4723.6,"4":4953.5,"6":5134.4,"8":5443.8,"10":5618.4,"12":5927.2,"14":6185.1,"16":6361,"18":6547.9,"20":6620.4,"22":6863.7,"24":6994.1,"26":7491.4,"28":7491.4,"30":7491.4,"32":7491.4,"34":7491.4,"36":7491.4,"38":7491.4,"40":7491.4},"E8":{"8":5995.9,"10":6261.4,"12":6425.5,"14":6622,"16":6835.1,"18":7219.9,"20":7415.1,"22":7746.8,"24":7930.6,"26":8383.4,"28":8383.4,"30":8551.3,"32":8551.3,"34":8551.3,"36":8551.3,"38":8551.3,"40":8551.3},"E9":{"10":7324.8,"12":7490.5,"14":7699.4,"16":7945.9,"18":8194.5,"20":8591.4,"22":8928.5,"24":9282.1,"26":9824,"28":9824,"30":10314,"32":10314,"34":10830.4,"36":10830.4,"38":11373,"40":11373},"W1":{"0":4300,"2":4763.3,"3":4887.7,"4":5150.6,"6":5461.3,"8":5919.3,"10":6133.3,"12":6433.5,"14":6727.3,"16":6958.8,"18":7172.2,"20":7430.7,"22":7430.7,"24":7430.7,"26":7430.7,"28":7430.7,"30":7430.7,"32":7430.7,"34":7430.7,"36":7430.7,"38":7430.7,"40":7430.7},"W2":{"0":4899.1,"2":5362.4,"3":5504.9,"4":5603.2,"6":5920.5,"8":6414.1,"10":6659.6,"12":6900,"14":7194.8,"16":7425.3,"18":7633.6,"20":7883.2,"22":8047,"24":8177.1,"26":8177.1,"28":8177.1,"30":8177.1,"32":8177.1,"34":8177.1,"36":8177.1,"38":8177.1,"40":8177.1},"W3":{"0":5536.7,"2":5766.9,"3":6004.2,"4":6081.1,"6":6329.2,"8":6817,"10":7325.1,"12":7564.6,"14":7841.6,"16":8125.9,"18":8639.4,"20":8985.1,"22":9192.1,"24":9412.5,"26":9712.4,"28":9712.4,"30":9712.4,"32":9712.4,"34":9712.4,"36":9712.4,"38":9712.4,"40":9712.4},"W4":{"0":6063,"2":6521.2,"3":6708.2,"4":6892.3,"6":7210,"8":7523.9,"10":7841.9,"12":8319.2,"14":8738.3,"16":9137.1,"18":9464.3,"20":9782.6,"22":10249.8,"24":10633.9,"26":11072.1,"28":11072.1,"30":11292.8,"32":11292.8,"34":11292.8,"36":11292.8,"38":11292.8,"40":11292.8},"W5":{"20":10779.9,"22":11326.8,"24":11734.5,"26":12184.8,"28":12184.8,"30":12795,"32":12795,"34":13433.9,"36":13433.9,"38":14106.8,"40":14106.8},"O1E":{"4":5535.7,"6":5911.3,"8":6130.1,"10":6353.3,"12":6572.7,"14":6873.6,"16":6873.6,"18":6873.6,"20":6873.6,"22":6873.6,"24":6873.6,"26":6873.6,"28":6873.6,"30":6873.6,"32":6873.6,"34":6873.6,"36":6873.6,"38":6873.6,"40":6873.6},"O2E":{"4":6873.6,"6":7014.8,"8":7237.7,"10":7614.8,"12":7906.4,"14":8123.3,"16":8123.3,"18":8123.3,"20":8123.3,"22":8123.3,"24":8123.3,"26":8123.3,"28":8123.3,"30":8123.3,"32":8123.3,"34":8123.3,"36":8123.3,"38":8123.3,"40":8123.3},"O3E":{"4":7825.7,"6":8201.2,"8":8613,"10":8878.2,"12":9315.5,"14":9685.3,"16":9897.1,"18":10186.2,"20":10186.2,"22":10186.2,"24":10186.2,"26":10186.2,"28":10186.2,"30":10186.2,"32":10186.2,"34":10186.2,"36":10186.2,"38":10186.2,"40":10186.2},"O1":{"0":4399.2,"2":4579.2,"3":5535.7,"4":5535.7,"6":5535.7,"8":5535.7,"10":5535.7,"12":5535.7,"14":5535.7,"16":5535.7,"18":5535.7,"20":5535.7,"22":5535.7,"24":5535.7,"26":5535.7,"28":5535.7,"30":5535.7,"32":5535.7,"34":5535.7,"36":5535.7,"38":5535.7,"40":5535.7},"O2":{"0":5068.9,"2":5773,"3":6648.7,"4":6873.6,"6":7014.8,"8":7014.8,"10":7014.8,"12":7014.8,"14":7014.8,"16":7014.8,"18":7014.8,"20":7014.8,"22":7014.8,"24":7014.8,"26":7014.8,"28":7014.8,"30":7014.8,"32":7014.8,"34":7014.8,"36":7014.8,"38":7014.8,"40":7014.8},"O3":{"0":5866.1,"2":6650.3,"3":7176.6,"4":7825.7,"6":8201.2,"8":8613,"10":8878.2,"12":9315.5,"14":9544.5,"16":9544.5,"18":9544.5,"20":9544.5,"22":9544.5,"24":9544.5,"26":9544.5,"28":9544.5,"30":9544.5,"32":9544.5,"34":9544.5,"36":9544.5,"38":9544.5,"40":9544.5},"O4":{"0":6609.3,"2":7650.7,"3":8162.3,"4":8275.1,"6":8748.8,"8":9257.2,"10":9891,"12":10382.7,"14":10725.1,"16":10921.7,"18":11035.4,"20":11035.4,"22":11035.4,"24":11035.4,"26":11035.4,"28":11035.4,"30":11035.4,"32":11035.4,"34":11035.4,"36":11035.4,"38":11035.4,"40":11035.4},"O5":{"0":7660.2,"2":8629.1,"3":9226.4,"4":9338.8,"6":9712.1,"8":9934.5,"10":10424.9,"12":10785.3,"14":11250.9,"16":11960.9,"18":12299.5,"20":12634.3,"22":13014.5,"24":13014.5,"26":13014.5,"28":13014.5,"30":13014.5,"32":13014.5,"34":13014.5,"36":13014.5,"38":13014.5,"40":13014.5},"O6":{"0":9188.9,"2":10094.5,"3":10757.3,"4":10757.3,"6":10798.5,"8":11261.3,"10":11322.7,"12":11322.7,"14":11966.2,"16":13103.7,"18":13771.2,"20":14438.7,"22":14818.5,"24":15203.2,"26":15408.3,"28":15408.3,"30":15408.3,"32":15408.3,"34":15408.3,"36":15408.3,"38":15408.3,"40":15408.3},"O7":{"0":12117.1,"2":12680,"3":12940.5,"4":13148.1,"6":13522.6,"8":13893.4,"10":14321.2,"12":14748,"14":15177,"16":16522.1,"18":17658.6,"20":17658.6,"22":17658.6,"24":17658.6,"26":17749.6,"28":17749.6,"30":18104.3,"32":18104.3,"34":18104.3,"36":18104.3,"38":18104.3,"40":18104.3},"O8":{"0":14582.9,"2":15061.1,"3":15377.7,"4":15465.9,"6":15861.8,"8":16522.1,"10":16676.1,"12":17303.6,"14":17484.4,"16":18024.9,"18":18807.4,"20":18999.9,"22":18999.9,"24":18999.9,"26":18999.9,"28":18999.9,"30":18999.9,"32":18999.9,"34":18999.9,"36":18999.9,"38":18999.9,"40":18999.9},"O9":{"20":18999.9,"22":18999.9,"24":18999.9,"26":18999.9,"28":18999.9,"30":18999.9,"32":18999.9,"34":18999.9,"36":18999.9,"38":18999.9,"40":18999.9},"O10":{"20":18999.9,"22":18999.9,"24":18999.9,"26":18999.9,"28":18999.9,"30":18999.9,"32":18999.9,"34":18999.9,"36":18999.9,"38":18999.9,"40":18999.9}},"specialRates":{"E1_UNDER_4_MONTHS":{"monthly":2381.5,"note":"E-1 with less than 4 months of active duty (DFAS Enlisted Note 5)."},"SENIOR_ENLISTED_ADVISOR":{"monthly":11836.9,"note":"E-9 serving as SEAC, MCPON, SMA, CMSAF, SMMC, CMSSF, MCPOCG, or SEA to the CNGB, regardless of years of service (DFAS Enlisted Notes 2-3)."},"CADET_MIDSHIPMAN":{"monthly":1540.1,"note":"Service academy cadets/midshipmen and ROTC members (DFAS Officer Note 1)."}},"limits":{"O7_TO_O10":{"monthly":18999.9,"basis":"Executive Schedule Level II","note":"The 2027 Executive Schedule is not set yet, so the 2026 Level II cap is kept. Already applied in the table values."},"O6_AND_BELOW":{"monthly":15408.3,"basis":"Executive Schedule Level V","note":"The 2027 Executive Schedule is not set yet, so the 2026 Level V cap is kept. Already applied in the table values."}},"notes":["A missing bracket key means the grade has no rate at that service level (e.g. E-9 below 10 years).","O-1E to O-3E apply to commissioned officers with more than 4 years of active enlisted and/or warrant officer service.","PROJECTED: each 2026 cell times 1.07 (E-1 to E-5), 1.06 (E-6 to E-9, W-1 to W-5, O-1 to O-3, O-1E to O-3E) or 1.05 (O-4 to O-10), rounded to the nearest 10 cents, then capped. DFAS works from unrounded rates, so a published 2027 cell can differ by about 10 cents.","Warrant officers aren't named in the plan; the band 'E6 to O3' runs through the warrant grades in DoD pay-grade order, so they get 6%."],"sources":{"enlisted":"https://www.dfas.mil/MilitaryMembers/payentitlements/Pay-Tables/Basic-Pay/EM/","officer":"https://www.dfas.mil/MilitaryMembers/payentitlements/Pay-Tables/Basic-Pay/CO/","officerPriorEnlisted":"https://www.dfas.mil/MilitaryMembers/payentitlements/Pay-Tables/Basic-Pay/CO_FE/","warrant":"https://dmva.alaska.gov/media/0bun1bmx/2026-state-active-duty-memo.pdf","basis2026":"assets/data/2026/military-pay.2026.json"}},"bas":{"unit":"USD/month","enlisted":476.95,"officer":328.48,"basII":953.9,"notes":["PLACEHOLDER: the 2026 rates. DFAS has not published 2027 BAS (checked December 17, 2026). Since PL 119-60 sec. 621 the enlisted rate follows USDA's liberal food plan, so 2027 may not be a simple percentage rise.","Warrant officers receive the officer rate.","BAS II applies only to enlisted members in single government quarters without adequate food storage/preparation when no government mess is available, and must be authorized by the Secretary concerned."],"source":"https://www.dfas.mil/MilitaryMembers/payentitlements/Pay-Tables/bas/","status":"placeholder"},"bah":{"unit":"USD/month","ratesFile":"bah-rates.2027.json","zipMapFile":"bah-zip-map.2027.json","notes":["2027 DTMO rates, released December 10, 2026; effective January 1, 2027.","BAH is based on the permanent duty station ZIP code, not the home address.","Rate protection: members already at a location keep the prior year's rate if the new rate is lower."]}}`;

  // assets/js/calculators/pay-data.js
  var DATA_DIR = "assets/data";
  var PAY_FILE_YEARS = Object.freeze([2024, 2025, 2026, 2027]);
  function dataFileUrl(name, year) {
    return `${DATA_DIR}/${year}/${name}.${year}.json`;
  }
  function payFileUrl(year) {
    return dataFileUrl("military-pay", year);
  }
  var cache = /* @__PURE__ */ new Map();
  function fetchJson(url) {
    if (!cache.has(url)) {
      cache.set(url, embeddedFetch(url).then((r) => {
        if (!r.ok) throw new Error(`Failed to load ${url}: ${r.status}`);
        return r.json();
      }).catch((err) => {
        cache.delete(url);
        throw err;
      }));
    }
    return cache.get(url);
  }
  function normalizeGrade(grade2) {
    return String(grade2).toUpperCase().replace(/[^A-Z0-9]/g, "");
  }
  async function loadPay(url) {
    const abs = new URL(url, document.baseURI);
    const pay = await fetchJson(abs.href);
    return { ...pay, _baseUrl: abs };
  }
  function basePay(pay, grade2, serviceYears) {
    if (!Number.isFinite(serviceYears) || serviceYears < 0) {
      throw new RangeError(
        "Service years must be a finite, non-negative number."
      );
    }
    const g = normalizeGrade(grade2);
    const bp = pay.base_pay;
    if (g === "E1" && serviceYears < 4 / 12) return bp.specialRates.E1_UNDER_4_MONTHS.monthly;
    const row = bp.grades[g];
    if (!row) throw new Error(`Unknown pay grade: ${grade2}`);
    let bracket = 0;
    if (serviceYears > 2) {
      for (const b of bp.yosBrackets) if (serviceYears > b) bracket = b;
    }
    return row[String(bracket)] ?? null;
  }
  registerData("2024/military-pay.2024.json", military_pay_2024_default);
  registerData("2025/military-pay.2025.json", military_pay_2025_default);
  registerData("2026/military-pay.2026.json", military_pay_2026_default);
  registerData("2027/military-pay.2027.json", military_pay_2027_default);

  // assets/js/calculators/retirement.js
  var SYSTEM_RATES = Object.freeze({ high3: 0.025, brs: 0.02 });
  function completedServiceMonths(adsd2, ets2) {
    const start = parseISODate(adsd2);
    const end = parseISODate(ets2);
    if (!start || !end || end <= start) return null;
    let months2 = (end.getUTCFullYear() - start.getUTCFullYear()) * 12 + end.getUTCMonth() - start.getUTCMonth();
    if (end.getUTCDate() < start.getUTCDate()) months2--;
    return Math.max(0, months2);
  }

  // assets/js/calculators/high3.js
  var PAY_TABLE_YEARS = Object.freeze([2024, 2025, 2026]);
  var AVERAGE_MONTHS = 36;
  var ASSUMED_ANNUAL_RAISE = 0.03;
  var ENACTED_RAISES = Object.freeze({
    // The President's 2027 pay plan (House Document 119-189), in effect January 1, 2027
    // unless Congress enacts a different raise: 7% for E-1 to E-5, 6% for E-6 to O-3 and
    // 5% for O-4 and above. The "E6 to O3" band runs through the warrant grades in DoD
    // order, so W-1 to W-5 (and O-1E to O-3E) get 6%. The FY2027 NDAA, not passed as of
    // December 17, 2026, would cap it at 6% (5% for O-4 and up): if it becomes law, E-1
    // to E-5 change to 0.06 here and in assets/data/2027/military-pay.2027.json.
    2027: (grade2) => /^E[1-5]$/.test(grade2) ? 0.07 : /^O([4-9]|10)$/.test(grade2) ? 0.05 : 0.06
  });
  var NEXT_RAISE_YEAR = PAY_TABLE_YEARS[PAY_TABLE_YEARS.length - 1] + 1;
  function raiseFor(year, grade2, nextRaisePercent = null) {
    if (year === NEXT_RAISE_YEAR && Number.isFinite(nextRaisePercent)) {
      return { year, rate: nextRaisePercent / 100, source: "yours" };
    }
    const enacted = ENACTED_RAISES[year];
    return enacted ? { year, rate: enacted(grade2), source: "enacted" } : { year, rate: ASSUMED_ANNUAL_RAISE, source: "assumed" };
  }
  var DEFAULT_LOOKUPS = Object.freeze({
    loadPay: (year) => loadPay(payFileUrl(year)),
    basePay
  });
  var pad = (number) => String(number).padStart(2, "0");
  var toISO = (date) => `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}`;
  function monthsBefore(date, count) {
    const year = date.getUTCFullYear();
    const month = date.getUTCMonth() - count;
    const lastDay = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
    return new Date(Date.UTC(year, month, Math.min(date.getUTCDate(), lastDay)));
  }
  function tableYearFor(year) {
    const first = PAY_TABLE_YEARS[0];
    const last = PAY_TABLE_YEARS[PAY_TABLE_YEARS.length - 1];
    return Math.min(last, Math.max(first, year));
  }
  var incomplete = (message) => ({ status: "incomplete", monthly: null, message });
  async function estimateHigh3Average(profile2, { lookups = DEFAULT_LOOKUPS } = {}) {
    const service = profile2?.service ?? {};
    const override = profile2?.retirement?.serviceOverrideMonths;
    const grade2 = normalizeGrade(service.rank ?? "");
    const ets2 = parseISODate(service.ets);
    const hasOverride = Number.isInteger(override) && override > 0;
    const nextRaise = profile2?.retirement?.nextRaisePercent;
    const nextRaisePercent = typeof nextRaise === "number" ? nextRaise : null;
    if (!grade2) return incomplete("Choose your pay grade to calculate this.");
    if (!ets2) return incomplete("Add your ETS date to calculate this.");
    if (!hasOverride && !parseISODate(service.adsd)) return incomplete("Add your ADSD to calculate this.");
    const months2 = [];
    for (let back = 1; back <= AVERAGE_MONTHS; back += 1) {
      const date = monthsBefore(ets2, back);
      date.setUTCDate(date.getUTCDate() + 1);
      const iso = toISO(date);
      let served;
      if (hasOverride) {
        served = override - (completedServiceMonths(iso, service.ets) ?? back);
      } else {
        served = iso < service.adsd ? null : completedServiceMonths(service.adsd, iso) ?? 0;
      }
      if (served === null || served < 0) break;
      const pastAnniversaryDay = !hasOverride && iso.slice(8) !== service.adsd.slice(8);
      const years = served / 12 + (pastAnniversaryDay ? 1e-6 : 0);
      months2.push({ date, years, tableYear: tableYearFor(date.getUTCFullYear()) });
    }
    if (!months2.length) return incomplete("Your ETS date needs to be after your ADSD.");
    let tables;
    try {
      const years = [...new Set(months2.map((month) => month.tableYear))];
      const loaded = await Promise.all(years.map((year) => lookups.loadPay(year)));
      tables = new Map(years.map((year, index) => [year, loaded[index]]));
    } catch (error) {
      return { status: "unavailable", monthly: null, message: "The pay tables couldn't be loaded, so enter this yourself." };
    }
    const newest = PAY_TABLE_YEARS[PAY_TABLE_YEARS.length - 1];
    const raises = /* @__PURE__ */ new Map();
    let total = 0;
    for (const month of months2) {
      let pay;
      try {
        pay = lookups.basePay(tables.get(month.tableYear), grade2, month.years);
      } catch {
        pay = null;
      }
      if (!Number.isFinite(pay)) {
        return incomplete(`The pay table has no ${service.rank} rate at ${Math.floor(month.years)} years of service. Enter this yourself.`);
      }
      for (let year = newest + 1; year <= month.date.getUTCFullYear(); year += 1) {
        const raise = raiseFor(year, grade2, nextRaisePercent);
        raises.set(year, raise);
        pay = roundCents(pay * (1 + raise.rate));
      }
      total += pay;
    }
    return {
      status: "ready",
      monthly: roundCents(total / months2.length),
      months: months2.length,
      grade: grade2,
      firstMonth: toISO(months2[months2.length - 1].date),
      lastMonth: toISO(months2[0].date),
      projected: raises.size > 0,
      raises: [...raises.values()].sort((a, b) => a.year - b.year)
    };
  }
  async function applyCalculatedHigh3Average() {
    const estimate = await estimateHigh3Average(getProfile());
    const profile2 = getProfile();
    const next = effectiveHigh3Average(profile2, estimate);
    if (next !== null && profile2.retirement.high3Average !== next) {
      profile2.retirement.high3Average = next;
      saveProfile(profile2);
    }
    return estimate;
  }
  function effectiveHigh3Average(profile2, estimate) {
    const override = profile2?.retirement?.high3Override;
    if (typeof override === "number" && override > 0) return override;
    return estimate?.status === "ready" ? estimate.monthly : null;
  }

  // assets/js/app.js
  var DATA_TABLES = Object.freeze([
    { name: "Military basic pay", source: "DFAS pay tables", year: "2024, 2025 and 2026" },
    { name: "2027 basic pay (projected)", source: "2026 table plus the President's 2027 pay plan, unless Congress sets a different raise", year: "7% for E-1 to E-5, 6% for E-6 to O-3, 5% for O-4 and up; 3% a year assumed after" },
    { name: "Basic Allowance for Subsistence", source: "DFAS BAS rates", year: "2026 (also used for 2027 until DFAS publishes it)" },
    { name: "Basic Allowance for Housing", source: "DTMO BAH rates and ZIP map", year: "2026 and 2027" }
  ]);
  var onLandingPage = /\/landing\.html$/i.test(window.location.pathname);
  var { adsd, ets } = getProfile().service;
  var alreadySetUp = Boolean(adsd && ets);
  var redirecting = !onLandingPage && !alreadySetUp && !getFlag("visited");
  if (redirecting) {
    window.location.replace("./landing.html");
  } else {
    startApp();
  }
  function startApp() {
    guardCeremonyPage();
    applyBranchTheme(getProfile().service.branch);
    initializeMotion();
    initializeSkeletons();
    initializePageTransitions();
    initializeAppNavigation();
    initializeCeremonyNav();
    const { retirement } = getProfile();
    if (!(Number(retirement.high3Average) > 0) && !document.getElementById("settings-form")) {
      applyCalculatedHigh3Average().catch((error) => console.error(error));
    }
    initializeFocusVisibility();
    initializeTabOverflow();
    initializeAnnouncements();
    document.querySelectorAll("dialog").forEach((dialog3) => {
      initializeAnnouncements(dialog3);
    });
  }

  // assets/js/references/ranks.js
  var SEA_SERVICE_RANKS = Object.freeze({
    E1: "Seaman Recruit",
    E2: "Seaman Apprentice",
    E3: "Seaman",
    E4: "Petty Officer Third Class",
    E5: "Petty Officer Second Class",
    E6: "Petty Officer First Class",
    E7: "Chief Petty Officer",
    E8: "Senior Chief Petty Officer",
    E9: "Master Chief Petty Officer",
    W2: "Chief Warrant Officer 2",
    W3: "Chief Warrant Officer 3",
    W4: "Chief Warrant Officer 4",
    W5: "Chief Warrant Officer 5",
    O1: "Ensign",
    O2: "Lieutenant Junior Grade",
    O3: "Lieutenant",
    O4: "Lieutenant Commander",
    O5: "Commander",
    O6: "Captain",
    O7: "Rear Admiral Lower Half",
    O8: "Rear Admiral",
    O9: "Vice Admiral",
    O10: "Admiral"
  });
  var formatGrade = (grade2) => grade2.replace(/^([EWO])/, "$1-");
  var ENLISTED_STARTS = ["E1", "E2", "E3"];
  function gradeRange(kind, from, to) {
    const grades = [];
    for (let number = from; number <= to; number++) {
      if (SEA_SERVICE_RANKS[`${kind}${number}`]) grades.push(`${kind}${number}`);
    }
    return grades;
  }
  function oldGloryLine({ current, start, enlistedTop } = {}) {
    const match = /^([EWO])-?(\d+)E?$/.exec(String(current ?? "").trim().toUpperCase());
    if (!match) return { starts: [], start: null, topOptions: [], enlistedTop: null, grades: [] };
    const kind = match[1];
    const number = Number(match[2]);
    const starts = kind === "O" ? [...ENLISTED_STARTS, "O1"] : ENLISTED_STARTS;
    const chosen = starts.includes(start) ? start : kind === "O" ? "O1" : "E3";
    if (kind === "E") {
      return {
        starts,
        start: chosen,
        topOptions: [],
        enlistedTop: null,
        grades: gradeRange("E", Number(chosen.slice(1)), number - 1)
      };
    }
    const commissioned = gradeRange(kind, 1, number - 1);
    if (chosen === "O1") return { starts, start: chosen, topOptions: [], enlistedTop: null, grades: commissioned };
    const topOptions = gradeRange("E", Number(chosen.slice(1)), 9);
    const top = topOptions.includes(enlistedTop) ? enlistedTop : null;
    return {
      starts,
      start: chosen,
      topOptions,
      enlistedTop: top,
      grades: [...top ? topOptions.slice(0, topOptions.indexOf(top) + 1) : [], ...commissioned]
    };
  }

  // assets/js/pages/ceremony.js
  var venue = (prefix) => [
    { key: `${prefix}Name`, label: "Venue", maxlength: 120 },
    { key: `${prefix}Address`, label: "Address", maxlength: 200, wide: true },
    { key: `${prefix}Contact`, label: "Point of contact", maxlength: 80 },
    { key: `${prefix}Phone`, label: "Phone", type: "tel", maxlength: 30 }
  ];
  var person = ({ bio = false } = {}) => [
    { key: "rank", label: "Pay grade", maxlength: 20, placeholder: "O-4" },
    { key: "title", label: "Rank or rate", maxlength: 40, placeholder: "LCDR", inName: true },
    { key: "firstName", label: "First name", maxlength: 60, inName: true },
    { key: "lastName", label: "Last name", maxlength: 60, inName: true },
    { key: "workPhone", label: "Work phone", type: "tel", maxlength: 30 },
    { key: "homePhone", label: "Home phone", type: "tel", maxlength: 30 },
    { key: "arrival", label: "Arrival date", type: "date", hint: "If they're traveling in." },
    ...bio ? [{ key: "bioLink", label: "Biography link", type: "url", maxlength: 300, placeholder: "https://", wide: true }] : [],
    { key: "contacted", label: "Has been contacted", type: "checkbox" },
    { key: "local", label: "Is local", type: "checkbox" },
    ...bio ? [{ key: "bioReceived", label: "Biography received", type: "checkbox" }] : []
  ];
  var OLD_GLORY_KEYS = { E6: "oldGlory1", E5: "oldGlory2", E4: "oldGlory3", E3: "oldGlorySeaman" };
  var oldGlory = () => oldGloryLine({
    current: profile.service?.rank,
    start: ceremony.roles.oldGloryStart,
    enlistedTop: ceremony.roles.oldGloryEnlistedTop
  });
  var GROUPS = {
    details: {
      title: "Ceremony details",
      rows: [
        [
          { title: "Time", fields: [
            { key: "startTime", label: "Starts", type: "time" },
            { key: "endTime", label: "Ends", type: "time" }
          ] },
          { title: "Uniform", fields: [
            { key: "uniformOfficial", label: "Official party", maxlength: 60, placeholder: "Summer whites" },
            { key: "uniformMilitary", label: "Military guests", maxlength: 60 },
            { key: "uniformCivilian", label: "Civilian guests", maxlength: 60, placeholder: "Business casual" }
          ] },
          { title: "Rehearsals", fields: [
            { key: "rehearsal1", label: "First rehearsal", type: "date", suggest: 5 },
            { key: "rehearsal2", label: "Second rehearsal", type: "date", suggest: 3 }
          ] }
        ],
        [
          { title: "Primary location", fields: venue("primary") },
          { title: "Alternate location", fields: venue("alternate") }
        ],
        [
          { title: "Guests", fields: [
            { key: "rsvps", label: "RSVPs received", type: "number", min: 0, max: 5e3 }
          ] }
        ]
      ]
    },
    presiding: { title: "Presiding officer", rows: [[{ title: "Presiding officer", fields: person({ bio: true }) }]] },
    emcee: { title: "Master of ceremonies", rows: [[{ title: "Master of ceremonies", fields: person() }]] },
    speaker: { title: "Guest speaker", rows: [[{ title: "Guest speaker", fields: person({ bio: true }) }]] },
    roles: {
      title: "Ceremony roles",
      rows: [[
        {
          title: "Old Glory",
          setting: () => oldGlorySetting(),
          // In passing order. A name outside the current range stays saved, just not shown.
          get fields() {
            return [
              { key: "oldGloryReader", label: "Reader", maxlength: 60 },
              ...oldGlory().grades.map((grade2) => ({
                key: OLD_GLORY_KEYS[grade2] ?? `oldGlory${grade2}`,
                label: `${SEA_SERVICE_RANKS[grade2]} (${formatGrade(grade2)})`,
                maxlength: 60
              }))
            ];
          }
        },
        { title: "The Watch", fields: [
          { key: "watchReader", label: "Reader", maxlength: 60 }
        ] },
        { title: "Sideboys", fields: [
          { key: "boatswain", label: "Boatswain's mate", maxlength: 60 },
          ...[1, 2, 3, 4, 5, 6].map((n) => ({ key: `sideboy${n}`, label: `Sideboy ${n}`, maxlength: 60 }))
        ] }
      ]]
    },
    retiree: {
      title: "Retiree information",
      rows: [[
        { title: "Professional", fields: [
          { key: "rate", label: "Rank or rate", maxlength: 40, placeholder: "CTRC" },
          { key: "warfare", label: "Warfare designations", maxlength: 60 },
          { key: "command", label: "Current command", maxlength: 120, wide: true },
          { from: "adsd", label: "Active duty service date" },
          { from: "ets", label: "Retirement date" },
          { key: "terminalLeave", label: "Terminal leave starts", type: "date" },
          { key: "jobHunting", label: "Job-hunting PTDY starts", type: "date" },
          { key: "houseHunting", label: "House-hunting PTDY starts", type: "date" }
        ] },
        { title: "Personal", fields: [
          { key: "firstName", label: "First name", maxlength: 60 },
          { key: "middleInitial", label: "Middle initial", maxlength: 3 },
          { key: "lastName", label: "Last name", maxlength: 60 },
          { key: "birthplace", label: "Birthplace", maxlength: 80 },
          { key: "highSchool", label: "High school", maxlength: 120 },
          { key: "graduated", label: "Graduation year", type: "number", min: 1900, max: 2100 },
          { key: "enlistedAt", label: "Enlistment location", maxlength: 80 },
          { key: "enlistReason", label: "Why you joined", type: "textarea", maxlength: 600, wide: true }
        ] }
      ]]
    }
  };
  var LISTS = {
    family: {
      title: "Family members",
      singular: "family member",
      columns: [
        { key: "relationship", label: "Relationship", maxlength: 40, required: true, placeholder: "Spouse" },
        { key: "name", label: "Name", maxlength: 80, required: true },
        { key: "age", label: "Age", type: "number", min: 0, max: 130, numeric: true },
        { key: "attending", label: "Attending", type: "select", options: [["", "Not sure"], ["yes", "Yes"], ["no", "No"]] },
        { key: "service", label: "Military service", maxlength: 80, placeholder: "None" },
        { key: "comment", label: "Notes", maxlength: 200, wide: true }
      ]
    },
    commands: {
      title: "Command history",
      singular: "command",
      sort: "from",
      columns: [
        { key: "command", label: "Command", maxlength: 160, required: true, wide: true },
        { key: "billet", label: "Billet", maxlength: 120, wide: true },
        { key: "from", label: "From", type: "date" },
        { key: "to", label: "To", type: "date" }
      ]
    },
    mentors: {
      title: "Notable mentors",
      singular: "mentor",
      columns: [
        { key: "name", label: "Name", maxlength: 80, required: true },
        { key: "note", label: "What they meant to you", maxlength: 300, type: "textarea", wide: true }
      ]
    },
    awards: {
      title: "Awards",
      singular: "award",
      columns: [
        { key: "award", label: "Award", maxlength: 120, required: true, wide: true },
        { key: "devices", label: "Devices", maxlength: 80, placeholder: "Gold star" },
        { key: "count", label: "Total", type: "number", min: 1, max: 99, numeric: true }
      ]
    },
    advancements: {
      title: "Advancement dates",
      singular: "advancement",
      sort: "date",
      columns: [
        { key: "rank", label: "Rank or rate", maxlength: 40, required: true, placeholder: "CTRC / E-7" },
        { key: "date", label: "Date", type: "date" }
      ]
    },
    deployments: {
      title: "Deployments",
      singular: "deployment",
      sort: "from",
      columns: [
        { key: "operation", label: "Operation", maxlength: 120, required: true, wide: true },
        { key: "location", label: "Location", maxlength: 120, wide: true },
        { key: "from", label: "From", type: "date" },
        { key: "to", label: "To", type: "date" }
      ]
    }
  };
  var TASKS = [
    [120, ["Submit final performance evaluation"]],
    [90, ["Fill out the retiree information sheet", "Submit the end-of-tour award"]],
    [75, ["Turn in the retiree information sheet"]],
    [70, ["Submit the guest list"]],
    [60, [
      "Reserve the venue",
      "Finalize your biography",
      "Finalize the guest speaker's biography",
      "Identify a master of ceremonies",
      "Order the shadow box",
      "Request a letter of appreciation from your governor",
      "Request letters of appreciation from your state senator and representative",
      "Pick up the retirement certificate",
      "Get a command photo",
      "Request a spouse certificate"
    ]],
    [45, ["Draft the retirement program", "Draft the ceremony script"]],
    [30, [
      "Finalize and order the retirement program",
      "Finalize the ceremony script",
      "Request a chaplain (if you want one)",
      "Send out invitations",
      "Request a region or area retirement message",
      "Schedule rehearsals"
    ]],
    [20, [
      { title: "Confirm the boatswain's mate and sideboys", sea: true },
      "Assign people to each detail",
      "Pick up or confirm the flag flown"
    ]],
    [15, [
      "Confirm the official party",
      "Pick up the shadow box",
      { title: "Get the ceremony into the plan of the day and week", sea: true }
    ]],
    [10, [
      "Order flowers",
      "Confirm the chaplain (if requested)",
      "Confirm the photographer",
      "Finish the ceremony binder"
    ]],
    [5, [{ title: "First rehearsal", rehearsal: "rehearsal1" }, "Clean the venue"]],
    [3, [{ title: "Second rehearsal", rehearsal: "rehearsal2" }]],
    [1, [
      "Clean and set up the venue",
      "Check the audio",
      "Pick up the flowers",
      "Check the master of ceremonies' binder",
      "Put water at the podium"
    ]]
  ].flatMap(([days2, items]) => items.map((item) => {
    const task = typeof item === "string" ? { title: item } : item;
    const id = task.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    return { ...task, days: days2, id };
  }));
  var SEA_SERVICES = /* @__PURE__ */ new Set(["navy", "coastguard"]);
  var DAY = 864e5;
  var dateFormat = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" });
  var longDateFormat = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" });
  var formatDate = (value, format = dateFormat) => {
    const date = value instanceof Date ? value : parseISODate(value);
    return date ? format.format(date) : "";
  };
  var isoOf = (date) => date.toISOString().slice(0, 10);
  var daysBefore = (date, days2) => new Date(date.getTime() - days2 * DAY);
  var formatTime = (value) => /^\d{2}:\d{2}$/.test(value ?? "") ? value.replace(":", "") : "";
  var plural = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`;
  var safeUrl = (value) => {
    try {
      const url = new URL(value);
      return ["http:", "https:"].includes(url.protocol) ? url.href : "";
    } catch {
      return "";
    }
  };
  var profile = getProfile();
  var ceremony = getCeremony();
  var ceremonyDate = () => parseISODate(profile.service?.ceremonyDate);
  var isSeaService = () => SEA_SERVICES.has(profile.service?.branch);
  function save(mutate, message) {
    const next = structuredClone(ceremony);
    mutate(next);
    try {
      saveCeremony(next);
    } catch (error) {
      console.error("Unable to save the ceremony plan:", error);
      announce("Couldn't save. Your browser's storage may be full or turned off.", { priority: "assertive" });
      return false;
    }
    ceremony = next;
    if (message) announce(message);
    return true;
  }
  function suggestedDate(days2) {
    const date = ceremonyDate();
    return date ? isoOf(daysBefore(date, days2)) : "";
  }
  function valueNode(field, record) {
    if (field.from) {
      const value2 = profile.service?.[field.from];
      const node2 = createElement("dd", "detail-value");
      if (value2) {
        node2.textContent = formatDate(value2);
      } else {
        node2.append(createElement("a", "btn-text btn-text--inline", "Add in Plan Setup"));
        node2.lastChild.href = `setup.html?tab=service&field=${field.from}`;
      }
      return node2;
    }
    const value = record[field.key];
    const node = createElement("dd", "detail-value");
    const empty = (text) => {
      node.classList.add("ceremony-empty");
      node.textContent = text;
      return node;
    };
    switch (field.type) {
      case "checkbox":
        node.textContent = value === true ? "Yes" : "No";
        if (value !== true) node.classList.add("ceremony-empty");
        return node;
      case "date":
        if (value) node.textContent = formatDate(value);
        else if (field.suggest && ceremonyDate()) return empty(`Suggested ${formatDate(suggestedDate(field.suggest))}`);
        else return empty("—");
        return node;
      case "time":
        return value ? (node.textContent = formatTime(value), node) : empty("—");
      case "tel": {
        if (!value) return empty("—");
        const link = createElement("a", "btn-text btn-text--inline", value);
        link.href = `tel:${value.replace(/[^\d+]/g, "")}`;
        node.append(link);
        return node;
      }
      case "url": {
        const href = safeUrl(value);
        if (!href) return empty("—");
        const link = createElement("a", "btn-text btn-text--inline", "View biography");
        link.href = href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        node.append(link);
        return node;
      }
      default:
        return value === void 0 || value === "" ? empty("—") : (node.textContent = String(value), node);
    }
  }
  function renderCard(card, record, { action } = {}) {
    const article = createElement("article", "app-card-detail ceremony-card p-6");
    const head = createElement("div", "ceremony-card__head");
    head.append(createElement("h3", "card-title card-title--serif", card.title));
    if (action) head.append(action);
    article.append(head);
    if (card.setting) article.append(card.setting());
    const list = createElement("dl", "ceremony-card__list mt-4 text-p1");
    for (const field of card.fields) {
      if (field.inName) continue;
      const row = createElement("div", "detail-row");
      row.append(createElement("dt", "detail-label", field.label), valueNode(field, record));
      list.append(row);
    }
    article.append(list);
    return article;
  }
  function oldGlorySetting() {
    const line = oldGlory();
    const wrap = createElement("div", "ceremony-setting");
    if (!line.starts.length) {
      const note = createElement("p", "form-hint", "Who passes the flag depends on your rank. ");
      const link = createElement("a", "btn-text btn-text--inline", "Add your pay grade");
      link.href = "setup.html?tab=service&field=rank";
      note.append(link);
      wrap.append(note);
      return wrap;
    }
    const change = (key, value, message, selector) => {
      save((next) => {
        if (value) next.roles[key] = value;
        else delete next.roles[key];
      }, message);
      renderGroup("roles", $("#ceremony-roles-cards"));
      document.querySelector(selector)?.focus();
    };
    const set = createElement("fieldset", "ceremony-setting__group");
    set.append(createElement("legend", "ceremony-setting__label", "Starting pay grade"));
    const options = createElement("div", "ceremony-setting__options");
    for (const grade2 of line.starts) {
      const label = createElement("label", "ceremony-setting__option");
      const input = createElement("input", "form-radio");
      input.type = "radio";
      input.name = "oldGloryStart";
      input.value = grade2;
      input.checked = grade2 === line.start;
      input.addEventListener("change", () => change(
        "oldGloryStart",
        grade2,
        `Old Glory starts at ${formatGrade(grade2)}.`,
        '[name="oldGloryStart"]:checked'
      ));
      label.append(input, formatGrade(grade2));
      options.append(label);
    }
    set.append(options);
    wrap.append(set);
    if (line.topOptions.length) {
      const label = createElement("label", "ceremony-setting__label", "Highest enlisted pay grade");
      label.htmlFor = "old-glory-enlisted-top";
      const select = createElement("select", "form-control");
      select.id = "old-glory-enlisted-top";
      for (const [value, text] of [["", "Choose"], ...line.topOptions.map((grade2) => [grade2, formatGrade(grade2)])]) {
        const option = createElement("option", "", text);
        option.value = value;
        select.append(option);
      }
      select.value = line.enlistedTop ?? "";
      select.addEventListener("change", () => change(
        "oldGloryEnlistedTop",
        select.value,
        "Old Glory updated.",
        "#old-glory-enlisted-top"
      ));
      const group = createElement("div", "ceremony-setting__group");
      group.append(label, select);
      wrap.append(group);
    }
    return wrap;
  }
  function editButton(groupId, label) {
    const button = createElement("button", "btn btn-secondary ceremony-edit", "Edit");
    button.type = "button";
    button.dataset.edit = groupId;
    button.setAttribute("aria-label", `Edit ${label.toLowerCase()}`);
    button.addEventListener("click", () => openGroupEditor(groupId, button));
    return button;
  }
  function renderGroup(groupId, container) {
    const group = GROUPS[groupId];
    const record = ceremony[groupId];
    container.replaceChildren();
    group.rows.forEach((cards, index) => {
      const row = createElement("div", `app-card-row app-card-row--divided${index ? " app-card-row--rule" : ""}`);
      row.style.setProperty("--cols", String(cards.length));
      for (const card of cards) {
        row.append(renderCard(card, record));
      }
      container.append(row);
    });
  }
  function renderPersonName(groupId) {
    const record = ceremony[groupId];
    const name = [record.title, record.firstName, record.lastName].filter(Boolean).join(" ");
    return name || "Not chosen yet";
  }
  function renderParty() {
    const container = $("#ceremony-party-cards");
    container.replaceChildren();
    const row = createElement("div", "app-card-row app-card-row--divided");
    row.style.setProperty("--cols", "3");
    for (const groupId of ["presiding", "emcee", "speaker"]) {
      const group = GROUPS[groupId];
      const card = renderCard(group.rows[0][0], ceremony[groupId], { action: editButton(groupId, group.title) });
      const name = createElement("p", "ceremony-card__name", renderPersonName(groupId));
      if (!Object.keys(ceremony[groupId]).length) name.classList.add("ceremony-empty");
      card.querySelector(".ceremony-card__head").after(name);
      row.append(card);
    }
    container.append(row);
  }
  function cellText(column, row) {
    const value = row[column.key];
    if (value === void 0 || value === "") return "";
    if (column.type === "date") return formatDate(value);
    if (column.type === "select") return column.options.find(([key]) => key === value)?.[1] ?? "";
    return String(value);
  }
  function sortedRows(listId) {
    const list = LISTS[listId];
    const rows = [...ceremony[listId]];
    if (list.sort) rows.sort((a, b) => String(b[list.sort] ?? "").localeCompare(String(a[list.sort] ?? "")));
    return rows;
  }
  function renderList(listId) {
    const list = LISTS[listId];
    const rows = sortedRows(listId);
    const block = createElement("div", "ceremony-list");
    block.dataset.list = listId;
    const head = createElement("div", "ceremony-list__head");
    const title = createElement("h3", "card-title card-title--serif", list.title);
    title.id = `ceremony-list-${listId}`;
    const count = createElement("span", "ceremony-list__count", rows.length ? String(rows.length) : "");
    title.append(count);
    const add = createElement("button", "btn btn-secondary", `Add ${list.singular}`);
    add.type = "button";
    add.dataset.add = listId;
    add.addEventListener("click", () => openRowEditor(listId, null, add));
    head.append(title, add);
    block.append(head);
    if (!rows.length) {
      block.append(createElement("p", "ceremony-list__empty", `No ${list.title.toLowerCase()} yet.`));
      return block;
    }
    const wrapper = createElement("div", "app-table-wrapper");
    const table = createElement("table", "app-table ceremony-table");
    table.setAttribute("aria-labelledby", title.id);
    const thead = createElement("thead");
    const headRow = createElement("tr");
    for (const column of list.columns) {
      const th = createElement("th", column.numeric ? "numeric" : "", column.label);
      th.scope = "col";
      headRow.append(th);
    }
    const actions = createElement("th", "ceremony-table__actions");
    actions.scope = "col";
    actions.append(createElement("span", "sr-only", "Actions"));
    headRow.append(actions);
    thead.append(headRow);
    const tbody = createElement("tbody");
    for (const row of rows) {
      const tr = createElement("tr");
      list.columns.forEach((column, index) => {
        const text = cellText(column, row);
        const cell2 = createElement(index ? "td" : "th", column.numeric ? "numeric" : "", text || "—");
        if (!index) cell2.scope = "row";
        if (!text) cell2.classList.add("ceremony-empty");
        tr.append(cell2);
      });
      const name = cellText(list.columns[0], row) || list.singular;
      const cell = createElement("td", "ceremony-table__actions");
      const edit = createElement("button", "btn-text", "Edit");
      edit.type = "button";
      edit.dataset.rowEdit = `${listId}:${row.id}`;
      edit.setAttribute("aria-label", `Edit ${name}`);
      edit.addEventListener("click", () => openRowEditor(listId, row.id, edit));
      const remove = createElement("button", "btn-text ceremony-delete", "Delete");
      remove.type = "button";
      remove.setAttribute("aria-label", `Delete ${name}`);
      remove.addEventListener("click", () => deleteRow(listId, row.id, name));
      cell.append(edit, remove);
      tr.append(cell);
      tbody.append(tr);
    }
    table.append(thead, tbody);
    wrapper.append(table);
    block.append(wrapper);
    return block;
  }
  function renderLists() {
    const container = $("#ceremony-lists");
    container.replaceChildren(...Object.keys(LISTS).map(renderList));
  }
  async function deleteRow(listId, rowId, name) {
    const list = LISTS[listId];
    const confirmed = await confirmAction({
      title: `Delete this ${list.singular}?`,
      body: `${name} will be removed from your ceremony plan.`,
      confirmLabel: "Delete"
    });
    if (!confirmed) return;
    const index = sortedRows(listId).findIndex((row) => row.id === rowId);
    if (!save((next) => {
      next[listId] = next[listId].filter((row) => row.id !== rowId);
    }, `${name} deleted.`)) return;
    renderLists();
    renderSummary();
    const rows = sortedRows(listId);
    const neighbour = rows[Math.min(index, rows.length - 1)];
    const target = neighbour ? document.querySelector(`[data-row-edit="${listId}:${neighbour.id}"]`) : document.querySelector(`[data-add="${listId}"]`);
    target?.focus();
  }
  var dialog2 = $("#ceremony-dialog");
  var form = $("#ceremony-form");
  var dialogBody = $("#ceremony-dialog-body");
  var dialogError = $("#ceremony-dialog-error");
  var onSubmit = null;
  var fieldCount = 0;
  function control(field, value) {
    const id = `ceremony-field-${++fieldCount}`;
    const wrap = createElement("div", `claim-field${field.wide || field.type === "textarea" ? " ceremony-field--wide" : ""}`);
    if (field.type === "checkbox") {
      const label2 = createElement("label", "plan-check");
      const input2 = createElement("input", "form-checkbox");
      input2.type = "checkbox";
      input2.id = id;
      input2.name = field.key;
      input2.checked = value === true;
      label2.htmlFor = id;
      label2.append(input2, ` ${field.label}`);
      wrap.append(label2);
      return wrap;
    }
    const label = createElement("label", "form-label", field.label);
    label.htmlFor = id;
    if (field.required) label.append(" ", createElement("span", "form-required", "(required)"));
    let input;
    if (field.type === "textarea") {
      input = createElement("textarea", "form-control");
      input.rows = 3;
    } else if (field.type === "select") {
      input = createElement("select", "form-control");
      for (const [optionValue, text] of field.options) {
        const option = createElement("option", "", text);
        option.value = optionValue;
        input.append(option);
      }
    } else {
      input = createElement("input", "form-control");
      input.type = field.type ?? "text";
      if (field.type === "number") {
        input.inputMode = "numeric";
        input.step = "1";
      }
      if (field.type === "tel") input.autocomplete = "off";
    }
    input.id = id;
    input.name = field.key;
    for (const attribute of ["maxlength", "min", "max", "placeholder"]) {
      if (field[attribute] !== void 0) input.setAttribute(attribute, field[attribute]);
    }
    if (field.required) input.required = true;
    if (field.suggest && ceremonyDate()) input.setAttribute("placeholder", suggestedDate(field.suggest));
    input.value = value === void 0 || value === null ? "" : String(value);
    wrap.append(label, input);
    const hintText = field.suggest && ceremonyDate() ? `Usually ${field.suggest} days before: ${formatDate(suggestedDate(field.suggest))}.` : field.hint;
    if (hintText) {
      const hint = createElement("p", "form-hint", hintText);
      hint.id = `${id}-hint`;
      input.setAttribute("aria-describedby", hint.id);
      wrap.append(hint);
    }
    return wrap;
  }
  function fieldset(legend, fields, record, { showLegend = true } = {}) {
    const set = createElement("fieldset", "ceremony-fieldset");
    const caption = createElement("legend", showLegend ? "ceremony-fieldset__legend" : "sr-only", legend);
    const grid = createElement("div", "claim-field-row");
    for (const field of fields) {
      if (field.from) continue;
      grid.append(control(field, record[field.key]));
    }
    set.append(caption, grid);
    return set;
  }
  function readFields(fields, base = {}) {
    const record = { ...base };
    for (const field of fields) {
      if (field.from) continue;
      const input = form.elements.namedItem(field.key);
      if (!input) continue;
      delete record[field.key];
      if (field.type === "checkbox") {
        if (input.checked) record[field.key] = true;
        continue;
      }
      const value = input.value.trim();
      if (value === "") continue;
      record[field.key] = field.type === "number" ? Number(value) : value;
    }
    return record;
  }
  function firstInvalid(fields) {
    for (const element of form.querySelectorAll("[aria-invalid]")) element.removeAttribute("aria-invalid");
    for (const field of fields) {
      if (field.from) continue;
      const input = form.elements.namedItem(field.key);
      if (!input || input.type === "checkbox") continue;
      let message = input.checkValidity() ? "" : input.validationMessage;
      if (!message && field.type === "url" && input.value.trim() && !safeUrl(input.value.trim())) {
        message = "Enter a web address that starts with http:// or https://.";
      }
      if (message) {
        input.setAttribute("aria-invalid", "true");
        return { input, message: `${field.label}: ${message}` };
      }
    }
    return null;
  }
  function openDialog({ title, submitLabel, build: build2, fields, submit, invoker, replacement, fallback }) {
    fieldCount = 0;
    $("#ceremony-dialog-title").textContent = title;
    $("#ceremony-save").textContent = submitLabel;
    dialogError.hidden = true;
    dialogError.textContent = "";
    dialogBody.replaceChildren(...build2());
    onSubmit = () => {
      const problem = firstInvalid(fields);
      if (problem) {
        dialogError.textContent = problem.message;
        dialogError.hidden = false;
        problem.input.focus();
        return;
      }
      if (submit()) dialog2.close("saved");
    };
    openManagedDialog(dialog2, {
      invoker,
      initialFocus: () => dialogBody.querySelector("input, select, textarea"),
      replacement,
      fallback
    });
  }
  function openGroupEditor(groupId, invoker) {
    const group = GROUPS[groupId];
    const cards = group.rows.flat();
    const fields = cards.flatMap((card) => card.fields);
    const single = cards.length === 1;
    openDialog({
      title: `Edit ${group.title.toLowerCase()}`,
      submitLabel: "Save changes",
      build: () => cards.map((card) => fieldset(card.title, card.fields, ceremony[groupId], { showLegend: !single })),
      fields,
      submit: () => {
        const saved = save((next) => {
          next[groupId] = readFields(fields, next[groupId]);
        }, `${group.title} saved.`);
        if (saved) renderAll();
        return saved;
      },
      invoker,
      replacement: () => document.querySelector(`[data-edit="${groupId}"]`),
      fallback: () => $("#main-content")
    });
  }
  function openRowEditor(listId, rowId, invoker) {
    const list = LISTS[listId];
    const existing = rowId ? ceremony[listId].find((row) => row.id === rowId) : null;
    const record = existing ?? {};
    openDialog({
      title: existing ? `Edit ${list.singular}` : `Add ${list.singular}`,
      submitLabel: existing ? "Save changes" : `Add ${list.singular}`,
      build: () => [fieldset(list.title, list.columns, record, { showLegend: false })],
      fields: list.columns,
      submit: () => {
        const id = existing?.id ?? crypto.randomUUID();
        const row = { ...readFields(list.columns, record), id };
        const name = cellText(list.columns[0], row) || list.singular;
        const saved = save((next) => {
          next[listId] = existing ? next[listId].map((item) => item.id === id ? row : item) : [...next[listId], row];
        }, existing ? `${name} saved.` : `${name} added.`);
        if (saved) {
          renderLists();
          renderSummary();
          rowId = id;
        }
        return saved;
      },
      invoker,
      replacement: () => document.querySelector(`[data-row-edit="${listId}:${rowId}"]`),
      fallback: () => document.querySelector(`[data-add="${listId}"]`)
    });
  }
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    onSubmit?.();
  });
  $("#ceremony-cancel").addEventListener("click", () => dialog2.close());
  $("#ceremony-close").addEventListener("click", () => dialog2.close());
  var openGroups = /* @__PURE__ */ new Set();
  var groupsInitialized = false;
  function visibleTasks() {
    const date = ceremonyDate();
    if (!date) return [];
    return TASKS.filter((task) => !task.sea || isSeaService()).map((task) => {
      const set = task.rehearsal && parseISODate(ceremony.details[task.rehearsal]);
      return { ...task, date: set || daysBefore(date, task.days) };
    });
  }
  function taskGroups(tasks) {
    const groups = /* @__PURE__ */ new Map();
    for (const task of tasks) {
      if (!groups.has(task.days)) groups.set(task.days, []);
      groups.get(task.days).push(task);
    }
    return [...groups].map(([days2, items]) => ({
      id: `days-${days2}`,
      days: days2,
      title: days2 === 1 ? "Day before, or the day of" : `${days2} days before`,
      date: daysBefore(ceremonyDate(), days2),
      tasks: items
    }));
  }
  function renderTasks() {
    const container = $("#ceremony-task-list");
    container.replaceChildren();
    const tasks = visibleTasks();
    const done = ceremony.tasks;
    if (!tasks.length) {
      container.append(createElement("p", "text-p1 text-muted p-6", "Add your ceremony date in Plan Setup to build this timeline."));
      return;
    }
    const groups = taskGroups(tasks);
    if (!groupsInitialized) {
      const first = groups.find((group) => group.tasks.some((task) => done[task.id] !== true));
      if (first) openGroups.add(first.id);
      groupsInitialized = true;
    }
    for (const group of groups) {
      const completed = group.tasks.filter((task) => done[task.id] === true).length;
      const total = group.tasks.length;
      const details = createElement("details", "app-card-list-item checklist-group");
      details.open = openGroups.has(group.id);
      details.dataset.group = group.id;
      details.addEventListener("toggle", () => {
        if (details.open) openGroups.add(group.id);
        else openGroups.delete(group.id);
      });
      const summary = createElement("summary", "checklist-summary");
      const heading = createElement("div", "min-w-0 flex-1");
      heading.append(
        createElement("h3", "checklist-group-title", group.title),
        createElement("p", "checklist-group-description", `${formatDate(group.date, longDateFormat)} · ${completed} of ${total} complete`)
      );
      const right = createElement("div", "flex shrink-0 items-center gap-3");
      if (completed === total) right.append(createElement("span", "status-badge status--success", "Complete"));
      const chevron = createElement("span", "checklist-chevron", "⌄");
      chevron.setAttribute("aria-hidden", "true");
      right.append(chevron);
      summary.append(heading, right);
      const content = createElement("div", "checklist-content space-y-5");
      for (const task of group.tasks) {
        const isDone = done[task.id] === true;
        const label = createElement("label", `checklist-task${isDone ? " checklist-task--completed" : ""}`);
        const checkbox = createElement("input", "form-checkbox mt-1");
        checkbox.type = "checkbox";
        checkbox.checked = isDone;
        checkbox.dataset.task = task.id;
        const text = createElement("span", "min-w-0 flex-1");
        text.append(
          createElement("span", "checklist-task-title", task.title),
          createElement("span", "checklist-task-date", `Target: ${formatDate(task.date, longDateFormat)}`)
        );
        label.append(checkbox, text);
        checkbox.addEventListener("change", () => {
          const checked = checkbox.checked;
          const saved = save((next) => {
            if (checked) next.tasks[task.id] = true;
            else delete next.tasks[task.id];
          }, checked ? `${task.title}: done.` : `${task.title}: not done.`);
          if (!saved) {
            checkbox.checked = !checked;
            return;
          }
          openGroups.add(group.id);
          renderTasks();
          renderSummary();
          document.querySelector(`[data-task="${task.id}"]`)?.focus();
        });
        content.append(label);
      }
      details.append(summary, content);
      container.append(details);
    }
  }
  function renderSummary() {
    const date = ceremonyDate();
    const details = ceremony.details;
    const today = todayUTC();
    const time = [formatTime(details.startTime), formatTime(details.endTime)].filter(Boolean).join("–");
    $("#ceremony-when").textContent = date ? formatDate(date) : "Not set";
    const days2 = date ? Math.round((date - today) / DAY) : null;
    $("#ceremony-countdown").textContent = days2 === null ? "" : [time, days2 > 0 ? `${plural(days2, "day")} to go` : days2 === 0 ? "Today" : "Done"].filter(Boolean).join(" · ");
    $("#ceremony-where").textContent = details.primaryName || "Not set";
    $("#ceremony-where").classList.toggle("ceremony-empty", !details.primaryName);
    $("#ceremony-where-detail").textContent = details.alternateName ? `Alternate: ${details.alternateName}` : "";
    const attending = ceremony.family.filter((member) => member.attending === "yes").length;
    $("#ceremony-rsvps").textContent = Number.isFinite(details.rsvps) ? String(details.rsvps) : "—";
    $("#ceremony-rsvps-detail").textContent = ceremony.family.length ? `${attending} of ${plural(ceremony.family.length, "family member")} attending` : "";
    const tasks = visibleTasks().sort((a, b) => a.date - b.date);
    const remaining = tasks.filter((task) => ceremony.tasks[task.id] !== true);
    const next = remaining[0];
    $("#ceremony-next").textContent = !tasks.length ? "—" : next ? next.title : "All done";
    $("#ceremony-next-date").textContent = next ? `${next.date < today ? "Overdue · was due" : "Due"} ${formatDate(next.date)}` : "";
    const percentage = tasks.length ? Math.round((tasks.length - remaining.length) / tasks.length * 100) : 0;
    $("#ceremony-progress").setAttribute("aria-valuenow", String(percentage));
    $("#ceremony-progress-bar").style.width = `${percentage}%`;
    $("#ceremony-progress-text").textContent = tasks.length ? `${tasks.length - remaining.length} of ${tasks.length} tasks done` : "";
  }
  function renderAll() {
    renderSummary();
    renderGroup("details", $("#ceremony-details-cards"));
    renderParty();
    const roles = $("#ceremony-roles");
    roles.hidden = !isSeaService();
    if (!roles.hidden) renderGroup("roles", $("#ceremony-roles-cards"));
    renderGroup("retiree", $("#ceremony-retiree-cards"));
    renderLists();
    renderTasks();
  }
  for (const button of document.querySelectorAll("[data-edit]")) {
    button.addEventListener("click", () => openGroupEditor(button.dataset.edit, button));
  }
  renderAll();
  createSlidingTabs(document.querySelector("#ceremony-page .ceremony-tabs"));
  window.addEventListener("storage", (event) => {
    if (event.key === null || /retirement-planner\.(ceremony|profile)/.test(event.key)) {
      profile = getProfile();
      ceremony = getCeremony();
      if (!dialog2.open) renderAll();
    }
  });
})();
//# sourceMappingURL=ceremony.bundle.js.map
