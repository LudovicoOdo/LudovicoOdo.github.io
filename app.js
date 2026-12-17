(function () {
  var translations = {
    en: {
      "nav.about": "About",
      "nav.projects": "Projects",
      "nav.education": "Education",
      "nav.skills": "Skills",
      "nav.beyond": "Beyond",
      "hero.status": "Milan, Italy · Open to HPC, Systems & SWE Roles (IT / EU / Remote)",
      "hero.subtitle": "M.Sc. Computer Science &amp; Engineering student (<strong>High-Performance Computing</strong>) at <strong>Politecnico di Milano</strong>. Building parallel numerical systems, distributed software, and production AI applications.",
      "hero.ctaCv": "Download CV (PDF)",
      "hero.ctaEmail": "Email",
      "kpi.an2dl": "AN2DL Deep Learning Challenge (0.8895 F1)",
      "kpi.saas": ">85% check-in time cut in QuickHost SaaS",
      "kpi.hpc": "PoliMi · C/C++, MPI, OpenMP, CUDA",
      "kpi.climbVal": "National",
      "kpi.climb": "Competitive Sport Climber in Italy",
      "focus.kicker": "01 / ENGINEERING FOCUS",
      "focus.title": "Core Technical Areas",
      "focus.c1Title": "High-Performance & Parallel Computing",
      "focus.c1Desc": "Low-level performance engineering in C and C++, shared/distributed memory parallelism with OpenMP and MPI, GPU acceleration with CUDA, and sparse numerical solvers.",
      "focus.c2Title": "Distributed Systems & Architectures",
      "focus.c2Desc": "Multi-client network architectures, dual RMI/TCP communication layers, resilient state synchronization, and clean modular MVC/API design.",
      "focus.c3Title": "Production Software & Applied AI",
      "focus.c3Desc": "End-to-end product engineering with Python, Flask, FastAPI, Next.js, PostgreSQL, PyTorch vision ensembles, and Gemini LLM/OCR pipelines with AES-256 security.",
      "proj.kicker": "02 / SELECTED PROJECTS",
      "proj.title": "Engineering & Research Work",
      "proj.fAll": "All",
      "proj.fHpc": "HPC & Systems",
      "proj.fAi": "AI & ML",
      "proj.fFull": "Full-Stack",
      "proj.viewGithub": "View on GitHub →",
      "proj.privateCode": "Code Private · Case Study",
      "proj.coursework": "PoliMi Coursework (Private Repo)",
      "proj.capstone": "B.Sc. Capstone (Private Repo)",
      "p1.cat": "Deep Learning · Computer Vision",
      "p1.badge": "2nd / 176 Teams · Public",
      "p1.title": "AN2DL Challenge — Galaxy Morphology Classification",
      "p1.desc": "Politecnico di Milano competition (702 students, 13,249 submissions) on 10-class telescope imagery. Co-developed the modular PyTorch training pipeline and led optimization strategies across 7 foundation backbones, DINOv2 forensic outlier cleaning, optical domain-shift augmentations, Noisy Student self-training, and Grad-CAM error diagnostics.",
      "p2.cat": "Co-Founder & Lead Engineer · SaaS",
      "p2.badge": "Concluded · Private Case Study",
      "p2.title": "QuickHost — Short-Term Rental Compliance SaaS",
      "p2.desc": "Engineered a full-stack SaaS platform automating Italian short-term rental operations, iCal sync, tourist tax, and mandatory police exports (Alloggiati Web 174-char fixed-width files). Built a Gemini Vision OCR pipeline, 24/7 multilingual AI guest concierge (25+ languages), AES-256 PII encryption, 2FA, and GDPR-by-Design purging.",
      "p3.cat": "Agentic AI · Hackathon",
      "p3.badge": "GDG AI Hack 2026 · Public",
      "p3.title": "Theory68 (TOK) — Metacognitive AI Learning Agent",
      "p3.desc": "Built in a 24-hour hackathon (160 participants / 40 teams) hosted by GDG - PoliMi for the Braynr track. Designed a 3-layer agent monitoring notes, chats, and FSRS flashcards via watchdog, scoring what/why/how concept depth with Gemini embeddings, and triggering targeted cognitive micro-games via a ReAct agent.",
      "p4.cat": "Scientific Computing · C++",
      "p4.badge": "Private · PoliMi M.Sc.",
      "p4.title": "Numerical Linear Algebra — Sparse Solvers & Spectral Graph Analysis",
      "p4.desc": "Implemented sparse 2D convolution operators and iterative linear solvers (LIS) in C++/Eigen for grayscale image denoising and deblurring. Constructed Graph Laplacians (Lg = Dg − Ag), verified symmetry/positive-definiteness, and computed sparse spectral decompositions on social-network matrices.",
      "p5.cat": "Distributed Systems · Java",
      "p5.badge": "Private · B.Sc. Capstone",
      "p5.title": "Codex Naturalis — Distributed Multiplayer Board Game",
      "p5.desc": "Politecnico di Milano Software Engineering capstone. Architected a distributed MVC multiplayer board game supporting concurrent lobbies, broadcast and private chat, and client reconnection resilience across dual network protocols (Java RMI and TCP Sockets) and dual UIs (JavaFX 21 GUI and Unicode CLI).",
      "edu.kicker": "03 / ACADEMIC PATH",
      "edu.title": "Education",
      "edu.mscDate": "Sept 2025 – Expected 2028",
      "edu.mscBadge": "M.Sc. · HPC Track",
      "edu.mscTitle": "M.Sc. in Computer Science and Engineering",
      "edu.mscDesc": "Specialization in High-Performance Computing (HPC), parallel architectures, and large-scale computational systems.",
      "edu.coursesLabel": "Key Coursework:",
      "edu.mscCourses": "Parallel Computing · Advanced Computer Architectures · Distributed Systems · Numerical Linear Algebra · Artificial Neural Networks & Deep Learning",
      "edu.bscBadge": "B.Sc. · Completed",
      "edu.bscTitle": "B.Sc. in Computer Science and Engineering",
      "edu.bscDesc": "Foundations in algorithms and data structures, operating systems, computer architectures, relational databases, and distributed software engineering.",
      "skills.kicker": "04 / TECHNICAL TOOLKIT",
      "skills.title": "Skills & Stack",
      "skills.s1": "Languages",
      "skills.s2": "HPC & Systems",
      "skills.s3": "AI, Backend & Security",
      "beyond.kicker": "05 / BEYOND ENGINEERING",
      "beyond.title": "Athletics, Music & Domain Background",
      "beyond.b1Tag": "Sport · National Level",
      "beyond.b1Title": "Competitive Sport Climber",
      "beyond.b1Desc": "Competed at national level across Italy, cultivating high-pressure decision-making, tactical route reading, and structured long-term performance planning.",
      "beyond.b2Tag": "Conservatorio · 3rd Year Triennio",
      "beyond.b2Title": "Classical Piano — Conservatorio \"Luisa D'Annunzio\"",
      "beyond.b2Desc": "Completed academic classical piano studies in Pescara through the 3rd year of the conservatory degree, reinforcing analytical discipline and daily precision.",
      "beyond.b3Title": "Insurance Operations & IVASS Regulatory Study",
      "beyond.b3Desc": "Supported risk assessment, policy documentation, and client operations while completing the full Italian IVASS (RUI) regulatory curriculum.",
      "beyond.b4Tag": "Communication",
      "beyond.b4Title": "Languages",
      "beyond.itName": "Italian",
      "beyond.itLevel": "Native",
      "beyond.enName": "English",
      "beyond.enLevel": "B2 (certified via Politecnico di Milano)",
      "cta.kicker": "GET IN TOUCH",
      "cta.title": "Open to HPC, Systems & Software Engineering Opportunities",
      "cta.desc": "Available for internships and graduate/junior roles in Italy, Europe, or remote."
    },
    it: {
      "nav.about": "Profilo",
      "nav.projects": "Progetti",
      "nav.education": "Formazione",
      "nav.skills": "Competenze",
      "nav.beyond": "Oltre il Codice",
      "hero.status": "Milano, Italia · Disponibile per ruoli HPC, Systems & SWE (IT / EU / Remote)",
      "hero.subtitle": "Laureando Magistrale in Ingegneria Informatica (<strong>High-Performance Computing</strong>) al <strong>Politecnico di Milano</strong>. Sviluppo sistemi numerici paralleli, architetture distribuite e applicazioni AI in produzione.",
      "hero.ctaCv": "Scarica CV (PDF)",
      "hero.ctaEmail": "Email",
      "kpi.an2dl": "AN2DL Deep Learning Challenge (0.8895 F1)",
      "kpi.saas": ">85% riduzione tempi di check-in (QuickHost)",
      "kpi.hpc": "PoliMi · C/C++, MPI, OpenMP, CUDA",
      "kpi.climbVal": "Nazionale",
      "kpi.climb": "Atleta Agonista Arrampicata Sportiva",
      "focus.kicker": "01 / AREE DI INGEGNERIA",
      "focus.title": "Ambiti Tecnici Principali",
      "focus.c1Title": "High-Performance & Parallel Computing",
      "focus.c1Desc": "Ingegneria delle prestazioni in C e C++, parallelismo a memoria condivisa e distribuita con OpenMP e MPI, accelerazione GPU con CUDA e solver numerici sparsi.",
      "focus.c2Title": "Sistemi Distribuiti & Architetture",
      "focus.c2Desc": "Architetture multi-client in rete, doppio layer di comunicazione RMI/TCP, gestione resiliente dello stato e design modulare MVC/API.",
      "focus.c3Title": "Software in Produzione & AI Applicata",
      "focus.c3Desc": "Sviluppo prodotto end-to-end con Python, Flask, FastAPI, Next.js, PostgreSQL, ensemble PyTorch per Computer Vision e pipeline LLM/OCR Gemini con sicurezza AES-256.",
      "proj.kicker": "02 / PROGETTI SELEZIONATI",
      "proj.title": "Progetti Ingegneristici e di Ricerca",
      "proj.fAll": "Tutti",
      "proj.fHpc": "HPC & Sistemi",
      "proj.fAi": "AI & ML",
      "proj.fFull": "Full-Stack",
      "proj.viewGithub": "Vedi su GitHub →",
      "proj.privateCode": "Codice Privato · Case Study",
      "proj.coursework": "Progetto PoliMi (Repo Privato)",
      "proj.capstone": "Prova Finale Triennale (Repo Privato)",
      "p1.cat": "Deep Learning · Computer Vision",
      "p1.badge": "2° / 176 Team · Pubblico",
      "p1.title": "AN2DL Challenge — Classificazione Morfologica di Galassie",
      "p1.desc": "Competizione Politecnico di Milano (702 studenti, 13.249 submission) su immagini telescopiche a 10 classi. Co-sviluppo della codebase PyTorch e guida alle strategie di ottimizzazione su 7 foundation model, pulizia outlier con DINOv2, data augmentation domain-shift, self-training Noisy Student e diagnostica Grad-CAM.",
      "p2.cat": "Co-Founder & Lead Engineer · SaaS",
      "p2.badge": "Concluso · Case Study Privato",
      "p2.title": "QuickHost — Piattaforma SaaS Compliance Affitti Brevi",
      "p2.desc": "Progettazione e sviluppo full-stack di una piattaforma SaaS per automatizzare gestione affitti brevi, sincronizzazione iCal, tassa di soggiorno ed esportazione tracciati Alloggiati Web (174 caratteri). Pipeline OCR con Gemini Vision, concierge AI multilingua 24/7 (25+ lingue), crittografia AES-256, 2FA e GDPR by Design.",
      "p3.cat": "Agentic AI · Hackathon",
      "p3.badge": "GDG AI Hack 2026 · Pubblico",
      "p3.title": "Theory68 (TOK) — Agente AI Metacognitivo per lo Studio",
      "p3.desc": "Sviluppato in 24 ore al GDG AI Hack 2026 (160 partecipanti / 40 team) di GDG - PoliMi sul track Braynr. Agente a 3 layer che monitora appunti, chat e flashcard FSRS via watchdog, valuta la profondità concettuale (what/why/how) con embedding Gemini e attiva micro-giochi cognitivi tramite agente ReAct.",
      "p4.cat": "Calcolo Scientifico · C++",
      "p4.badge": "Privato · Magistrale PoliMi",
      "p4.title": "Numerical Linear Algebra — Solver Sparsi & Analisi Spettrale",
      "p4.desc": "Implementazione in C++/Eigen di operatori di convoluzione 2D sparsi e solver lineari iterativi (LIS) per denoising e deblurring di immagini. Costruzione di Graph Laplacian (Lg = Dg − Ag), verifica di simmetria/definita positività e decomposizione spettrale su matrici di social network.",
      "p5.cat": "Sistemi Distribuiti · Java",
      "p5.badge": "Privato · Prova Finale Triennale",
      "p5.title": "Codex Naturalis — Gioco da Tavolo Multiplayer Distribuito",
      "p5.desc": "Progetto finale di Ingegneria del Software al Politecnico di Milano. Architettura MVC distribuita con lobby concorrenti, chat privata/broadcast e riconnessione resiliente su doppio protocollo di rete (Java RMI e TCP Sockets) e doppia interfaccia (GUI JavaFX 21 e CLI Unicode), verificata con JUnit 4.",
      "edu.kicker": "03 / PERCORSO ACCADEMICO",
      "edu.title": "Formazione",
      "edu.mscDate": "Sett 2025 – Prevista 2028",
      "edu.mscBadge": "Magistrale · Indirizzo HPC",
      "edu.mscTitle": "Laurea Magistrale in Ingegneria Informatica",
      "edu.mscDesc": "Indirizzo High-Performance Computing (HPC), focalizzato su architetture parallele e sistemi di calcolo su larga scala.",
      "edu.coursesLabel": "Corsi principali:",
      "edu.mscCourses": "Calcolo Parallelo · Architetture Avanzate · Sistemi Distribuiti · Numerical Linear Algebra · Artificial Neural Networks & Deep Learning",
      "edu.bscBadge": "Triennale · Conseguita",
      "edu.bscTitle": "Laurea Triennale in Ingegneria Informatica",
      "edu.bscDesc": "Basi di algoritmi e strutture dati, sistemi operativi, architetture degli elaboratori, basi di dati e ingegneria del software distribuita.",
      "skills.kicker": "04 / STACK TECNOLOGICO",
      "skills.title": "Competenze Tecniche",
      "skills.s1": "Linguaggi",
      "skills.s2": "HPC & Sistemi",
      "skills.s3": "AI, Backend & Sicurezza",
      "beyond.kicker": "05 / OLTRE L'INGEGNERIA",
      "beyond.title": "Sport, Musica e Background Normativo",
      "beyond.b1Tag": "Sport · Livello Nazionale",
      "beyond.b1Title": "Arrampicata Sportiva Agonistica",
      "beyond.b1Desc": "Competizione a livello nazionale in Italia: gestione dello stress, lettura tattica della via e pianificazione rigorosa della performance.",
      "beyond.b2Tag": "Conservatorio · III Anno Triennio",
      "beyond.b2Title": "Pianoforte Classico — Conservatorio \"Luisa D'Annunzio\"",
      "beyond.b2Desc": "Studi accademici di pianoforte a Pescara fino al III anno del Triennio, sviluppando disciplina analitica e precisione esecutiva.",
      "beyond.b3Title": "Operatività Assicurativa & Normativa IVASS",
      "beyond.b3Desc": "Supporto operativo nella gestione pratiche assicurative, valutazione del rischio e studio completo del programma normativo per l'abilitazione IVASS (RUI).",
      "beyond.b4Tag": "Comunicazione",
      "beyond.b4Title": "Lingue",
      "beyond.itName": "Italiano",
      "beyond.itLevel": "Madrelingua",
      "beyond.enName": "Inglese",
      "beyond.enLevel": "Livello B2 (certificato tramite Politecnico di Milano)",
      "cta.kicker": "CONTATTI",
      "cta.title": "Aperto a Opportunità in HPC, Sistemi e Software Engineering",
      "cta.desc": "Disponibile per tirocini e posizioni junior/graduate in Italia, Europa o da remoto."
    }
  };

  var currentLang = document.documentElement.getAttribute("lang") === "it" ? "it" : "en";
  var currentTheme = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";

  function applyLanguage(lang) {
    currentLang = lang === "it" ? "it" : "en";
    var dict = translations[currentLang];
    document.documentElement.setAttribute("lang", currentLang);
    try { localStorage.setItem("lo-lang", currentLang); } catch (e) {}

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      var active = btn.getAttribute("data-lang-btn") === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    updateThemeLabel();
  }

  function updateThemeLabel() {
    var labelEl = document.querySelector(".theme-label");
    if (!labelEl) return;
    if (currentTheme === "dark") {
      labelEl.textContent = currentLang === "it" ? "Chiaro" : "Light";
    } else {
      labelEl.textContent = currentLang === "it" ? "Scuro" : "Dark";
    }
  }

  function applyTheme(theme) {
    currentTheme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", currentTheme);
    try { localStorage.setItem("lo-theme", currentTheme); } catch (e) {}
    updateThemeLabel();
  }

  // Language buttons
  document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLanguage(btn.getAttribute("data-lang-btn"));
    });
  });

  // Theme button
  var themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      applyTheme(currentTheme === "dark" ? "light" : "dark");
    });
  }

  // Project filters
  var filterBtns = document.querySelectorAll(".filter-btn");
  var projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var filter = btn.getAttribute("data-filter");
      filterBtns.forEach(function (b) { b.classList.toggle("is-active", b === btn); });

      projectCards.forEach(function (card) {
        var cats = (card.getAttribute("data-category") || "").split(/\s+/);
        var show = filter === "all" || cats.indexOf(filter) !== -1;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  // Mobile nav
  var menuToggle = document.getElementById("menu-toggle");
  var navLinks = document.getElementById("nav-links");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      var open = navLinks.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Year & init
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  applyTheme(currentTheme);
  applyLanguage(currentLang);
})();
