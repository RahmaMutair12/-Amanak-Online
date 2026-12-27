
document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];

  /* ================================
     LANGUAGE SYSTEM
  ================================= */

  let currentLang = localStorage.getItem("amanakLanguage") || "ar";
  if (!["ar", "en"].includes(currentLang)) currentLang = "ar";

  function t(ar, en) {
    return currentLang === "ar" ? ar : en;
  }

  function applyLanguage() {
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";

    $$("[data-ar][data-en]").forEach(element => {
      element.textContent = element.dataset[currentLang];
    });

    $$("[data-placeholder-ar][data-placeholder-en]").forEach(element => {
      element.placeholder = element.dataset[`placeholder${currentLang.toUpperCase()}`];
    });

    $("#languageBtn").textContent = currentLang === "ar" ? "EN" : "AR";

    $("#menuToggle").setAttribute(
      "aria-label",
      t("فتح القائمة", "Open menu")
    );

    $("#backToTop").setAttribute(
      "aria-label",
      t("العودة للأعلى", "Back to top")
    );

    document.title = t(
      "أمانك أونلاين | AMANAK ONLINE",
      "AMANAK ONLINE | Digital Safety"
    );

    updatePasswordRules();
    updatePasswordStrengthText();

    if (quizStarted && !quizFinished) {
      renderQuestion();
    } else if (quizFinished) {
      renderQuizResult();
    }

    updateQuizLabels();
  }

  $("#languageBtn").addEventListener("click", () => {
    currentLang = currentLang === "ar" ? "en" : "ar";

    try {
      localStorage.setItem("amanakLanguage", currentLang);
    } catch (error) {
      console.warn("Language preference could not be saved.");
    }

    applyLanguage();
  });

  /* ================================
     TOAST NOTIFICATIONS
  ================================= */

  let toastTimer;

  function showNotice(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3200);
  }

  /* ================================
     MOBILE MENU
  ================================= */

  const menuToggle = $("#menuToggle");
  const navLinks = $("#navLinks");

  function closeMenu() {
    navLinks.classList.remove("open");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
  }

  menuToggle.addEventListener("click", () => {
    const opened = navLinks.classList.toggle("open");
    menuToggle.textContent = opened ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", String(opened));
  });

  $$(".nav-links a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", event => {
    if (!event.target.closest(".navbar")) closeMenu();
  });

  /* ================================
     NAVIGATION ACTIVE LINK
  ================================= */

  const sections = $$("main section[id]");
  const navAnchors = $$(".nav-links a");

  function activateNavigation() {
    let current = "home";

    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 160) {
        current = section.id;
      }
    });

    navAnchors.forEach(link => {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === `#${current}`
      );
    });
  }

  window.addEventListener("scroll", activateNavigation);
  activateNavigation();

  /* ================================
     BACK TO TOP + YEAR
  ================================= */

  const backToTop = $("#backToTop");

  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("show", window.scrollY > 400);
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  $("#year").textContent = new Date().getFullYear();

  /* ================================
     PROGRESS AND ACHIEVEMENTS
  ================================= */

  const STORAGE_KEY = "amanakLearningProgress";

  const defaultProgress = {
    points: 0,
    tests: 0,
    badges: [],
    bestScore: 0
  };

  let progress = { ...defaultProgress };

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

    if (saved && typeof saved === "object") {
      progress = {
        ...defaultProgress,
        points: Number(saved.points) || 0,
        tests: Number(saved.tests) || 0,
        bestScore: Number(saved.bestScore) || 0,
        badges: Array.isArray(saved.badges) ? saved.badges : []
      };
    }
  } catch (error) {
    console.warn("Could not load saved progress.");
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (error) {
      console.warn("Could not save progress.");
    }

    updateAchievements();
  }

  function addPoints(amount) {
    progress.points += amount;
    saveProgress();
  }

  function updateAchievements() {
    const conditions = {
      badgeFirst: progress.tests >= 1,
      badgeExpert: progress.bestScore >= 80,
      badgeHero: progress.tests >= 3
    };

    Object.entries(conditions).forEach(([id, unlocked]) => {
      const element = document.getElementById(id);

      if (element) {
        element.classList.toggle("unlocked", unlocked);
      }

      if (unlocked && !progress.badges.includes(id)) {
        progress.badges.push(id);
      }
    });

    $("#pointsValue").textContent = progress.points;
    $("#testsValue").textContent = progress.tests;
    $("#badgesValue").textContent = progress.badges.length;
  }

  /* ================================
     MESSAGE ANALYZER
  ================================= */

  const messageInput = $("#messageInput");
  const analysisResult = $("#analysisResult");

  $("#sampleBtn").addEventListener("click", () => {
    messageInput.value = t(
      "مبروك! لقد ربحت جائزة مجانية. اضغط على الرابط فورًا وأدخل كلمة المرور وبيانات حسابك لاستلام الجائزة.",
      "Congratulations! You won a free prize. Click the link immediately and enter your password and account details to claim it."
    );

    messageInput.focus();
  });

  $("#analyzeBtn").addEventListener("click", analyzeMessage);

  function analyzeMessage() {
    const message = messageInput.value.trim();

    if (!message) {
      showAnalysis(
        "warning",
        "⚠️",
        t("أدخل نصًا أولًا", "Enter some text first"),
        t("اكتب رسالة أو رابطًا تجريبيًا للتحليل.", "Enter a sample message or link to analyze.")
      );
      return;
    }

    if (message.length > 5000) {
      showAnalysis(
        "warning",
        "⚠️",
        t("النص طويل جدًا", "Text is too long"),
        t("أدخل نصًا أقصر للتحليل.", "Please enter a shorter text.")
      );
      return;
    }

    const indicators = [
      {
        ar: "وعود بجوائز مجانية",
        en: "Promises of free prizes",
        words: ["ربحت جائزة", "مبروك", "جائزة مجانية", "فزت بجائزة", "prize", "winner"],
        weight: 2
      },
      {
        ar: "طلب كلمات المرور أو بيانات الحساب",
        en: "Requests for passwords or account details",
        words: ["كلمة المرور", "بيانات حسابك", "بيانات الدخول", "password", "login details"],
        weight: 4
      },
      {
        ar: "الضغط والاستعجال",
        en: "Pressure or urgency",
        words: ["فورًا", "بسرعة", "خلال دقائق", "آخر فرصة", "عاجل", "immediately"],
        weight: 2
      },
      {
        ar: "طلب بيانات مالية",
        en: "Requests for financial information",
        words: ["رقم البطاقة", "بيانات بنكية", "الحساب البنكي", "تحويل الأموال", "bank details"],
        weight: 4
      },
      {
        ar: "روابط غير واضحة",
        en: "Unclear links",
        words: ["اضغط هنا", "click here", "افتح الرابط", "رابط الاستلام"],
        weight: 2
      },
      {
        ar: "انتحال جهة موثوقة",
        en: "Impersonation of a trusted organization",
        words: ["حسابك سيتم إغلاقه", "تأكيد هويتك", "تحديث بياناتك", "verify your account"],
        weight: 3
      }
    ];

    const lower = message.toLowerCase();
    let score = 0;
    const findings = [];

    indicators.forEach(item => {
      const found = item.words.some(word =>
        lower.includes(word.toLowerCase())
      );

      if (found) {
        score += item.weight;
        findings.push(item);
      }
    });

    if (/https?:\/\/|www\./i.test(message)) {
      score += 1;
      findings.push({
        ar: "وجود رابط يحتاج إلى التحقق من مصدره",
        en: "A link is present and needs source verification"
      });
    }

    score = Math.min(score, 10);

    let level;
    let icon;
    let explanation;
    let resultClass;

    if (score >= 7) {
      level = t("مؤشرات خطر مرتفعة", "High-risk indicators");
      icon = "🚨";
      explanation = t(
        "توجد عدة علامات تستدعي الحذر. لا تضغط على الروابط ولا تشارك أي بيانات.",
        "Several warning signs were found. Do not open links or share personal information."
      );
      resultClass = "warning";
    } else if (score >= 3) {
      level = t("مؤشرات تستحق الانتباه", "Indicators requiring attention");
      icon = "⚠️";
      explanation = t(
        "هناك بعض العلامات التي تحتاج إلى التحقق من مصدر الرسالة قبل التفاعل معها.",
        "Some signs require checking the sender before interacting with the message."
      );
      resultClass = "warning";
    } else {
      level = t("مؤشرات محدودة في النص", "Few indicators found");
      icon = "🔍";
      explanation = t(
        "لم تظهر مؤشرات كثيرة في النص، لكن هذا لا يعني أن الرسالة آمنة.",
        "Few indicators were found, but this does not guarantee that the message is safe."
      );
      resultClass = "safe";
    }

    const findingsList = findings.length
      ? findings.map(item => `<li>${escapeHTML(item[currentLang])}</li>`).join("")
      : `<li>${t("لم يتم العثور على مؤشرات واضحة من القواعد الحالية.", "No clear indicators were found by the current rules.")}</li>`;

    analysisResult.className = `result-box ${resultClass}`;
    analysisResult.innerHTML = `
      <span class="result-icon">${icon}</span>
      <div>
        <h4>${level}</h4>
        <p>${explanation}</p>
        <p><strong>${t("مؤشر التحليل:", "Analysis score:")} ${score}/10</strong></p>
        <br>
        <strong>${t("الملاحظات:", "Findings:")}</strong>
        <ul>${findingsList}</ul>
        <p style="margin-top:12px">
          <strong>${t("النصيحة:", "Advice:")}</strong>
          ${t(
            "تحقق من الجهة عبر موقعها الرسمي، ولا تشارك كلمات المرور أو رموز التحقق.",
            "Verify the sender through the official website. Never share passwords or verification codes."
          )}
        </p>
        <p class="privacy-note">${t(
          "هذا تحليل توعوي مبسط وليس حكمًا مؤكدًا على سلامة الرسالة.",
          "This is a basic educational check, not a definitive safety verdict."
        )}</p>
      </div>
    `;

    addPoints(2);
  }

  function showAnalysis(type, icon, title, message) {
    analysisResult.className = `result-box ${type}`;
    analysisResult.replaceChildren();

    const iconElement = document.createElement("span");
    iconElement.className = "result-icon";
    iconElement.textContent = icon;

    const content = document.createElement("div");
    const heading = document.createElement("h4");
    const paragraph = document.createElement("p");

    heading.textContent = title;
    paragraph.textContent = message;

    content.append(heading, paragraph);
    analysisResult.append(iconElement, content);
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[character]);
  }

  /* ================================
     PASSWORD STRENGTH
  ================================= */

  const passwordInput = $("#passwordInput");
  const strengthBar = $("#strengthBar");
  const strengthText = $("#strengthText");

  const passwordRuleText = {
    lengthRule: ["○ 12 حرفًا أو أكثر", "○ 12 characters or more"],
    upperRule: ["○ حرف كبير", "○ Uppercase letter"],
    lowerRule: ["○ حرف صغير", "○ Lowercase letter"],
    numberRule: ["○ رقم", "○ Number"],
    symbolRule: ["○ رمز خاص", "○ Special character"]
  };

  function updatePasswordRules() {
    Object.entries(passwordRuleText).forEach(([id, labels]) => {
      const element = document.getElementById(id);
      const passed = element.classList.contains("done");

      element.textContent =
        (passed ? "✓ " : "○ ") +
        (currentLang === "ar" ? labels[0].substring(2) : labels[1].substring(2));
    });
  }

  function updatePasswordStrengthText() {
    if (!passwordInput.value) {
      strengthText.textContent = t("لم يتم التقييم بعد", "Not evaluated yet");
    }
  }

  $("#togglePassword").addEventListener("click", () => {
    const isHidden = passwordInput.type === "password";

    passwordInput.type = isHidden ? "text" : "password";
    $("#togglePassword").textContent = isHidden ? "🙈" : "👁";
  });

  passwordInput.addEventListener("input", evaluatePassword);

  function evaluatePassword() {
    const value = passwordInput.value;

    const checks = {
      lengthRule: value.length >= 12,
      upperRule: /[A-Z]/.test(value),
      lowerRule: /[a-z]/.test(value),
      numberRule: /\d/.test(value),
      symbolRule: /[^A-Za-z0-9]/.test(value)
    };

    let score = 0;

    Object.entries(checks).forEach(([id, passed]) => {
      const element = document.getElementById(id);

      element.classList.toggle("done", passed);

      if (passed) score++;
    });

    updatePasswordRules();

    strengthBar.style.width = `${score * 20}%`;

    const labels = [
      ["لم يتم التقييم بعد", "Not evaluated yet"],
      ["ضعيفة جدًا", "Very weak"],
      ["ضعيفة", "Weak"],
      ["متوسطة", "Moderate"],
      ["جيدة", "Good"],
      ["ممتازة من حيث الخصائص", "Strong characteristics"]
    ];

    strengthText.textContent = value
      ? labels[score][currentLang === "ar" ? 0 : 1]
      : labels[0][currentLang === "ar" ? 0 : 1];
  }

  /* ================================
     PRIVACY CHECKLIST
  ================================= */

  const privacyChecks = $$(".privacy-check");
  const CHECKLIST_KEY = "amanakPrivacyChecklist";

  try {
    const savedChecks = JSON.parse(localStorage.getItem(CHECKLIST_KEY));

    if (Array.isArray(savedChecks)) {
      privacyChecks.forEach((checkbox, index) => {
        checkbox.checked = savedChecks[index] === true;
      });
    }
  } catch (error) {
    console.warn("Could not load privacy checklist.");
  }

  function updatePrivacyProgress() {
    const checked = privacyChecks.filter(item => item.checked).length;
    const percentage = Math.round((checked / privacyChecks.length) * 100);

    $("#privacyPercent").textContent = `${percentage}%`;
    $("#privacyBar").style.width = `${percentage}%`;

    try {
      localStorage.setItem(
        CHECKLIST_KEY,
        JSON.stringify(privacyChecks.map(item => item.checked))
      );
    } catch (error) {
      console.warn("Could not save privacy checklist.");
    }
  }

  privacyChecks.forEach(item => {
    item.addEventListener("change", updatePrivacyProgress);
  });

  updatePrivacyProgress();

  /* ================================
     CYBERBULLYING SCENARIO
  ================================= */

  let scenarioAnswered = false;

  function resetScenario() {
    scenarioAnswered = false;

    $$(".scenario-option").forEach(button => {
      button.disabled = false;
      button.style.borderColor = "";
    });

    $("#scenarioFeedback").textContent = "";
  }

  $$(".scenario-option").forEach(button => {
    button.addEventListener("click", () => {
      if (scenarioAnswered) return;

      scenarioAnswered = true;

      $$(".scenario-option").forEach(item => {
        item.disabled = true;
      });

      const correct = button.dataset.correct === "true";

      button.style.borderColor = correct ? "#27e6a1" : "#ff667d";

      $("#scenarioFeedback").textContent = correct
        ? t(
            "✓ إجابة صحيحة! الاحتفاظ بالأدلة والإبلاغ وطلب المساعدة تصرف مسؤول.",
            "✓ Correct! Keeping evidence, reporting, and seeking help are responsible actions."
          )
        : t(
            "ليست الإجابة الصحيحة. الأفضل عدم الانتقام والاحتفاظ بالأدلة وطلب المساعدة.",
            "Not quite. Avoid revenge, keep evidence, and ask for help."
          );

      if (correct) addPoints(5);
    });
  });

  /* ================================
     QUIZ QUESTIONS
  ================================= */

  const questions = [
    {
      ar: "ما أفضل طريقة لحماية حسابك؟",
      en: "What is the best way to protect your account?",
      options: [
        ["استخدام كلمة مرور قوية وفريدة", "Use a strong, unique password"],
        ["مشاركة كلمة المرور مع الأصدقاء", "Share your password with friends"],
        ["استخدام كلمة واحدة في كل المواقع", "Use the same password everywhere"]
      ],
      correct: 0,
      explanation: [
        "كلمة المرور القوية والفريدة تقلل خطر الوصول غير المصرح به.",
        "A strong, unique password reduces the risk of unauthorized access."
      ]
    },
    {
      ar: "ماذا تفعل عند وصول رابط مجهول؟",
      en: "What should you do when you receive an unknown link?",
      options: [
        ["أضغط عليه فورًا", "Open it immediately"],
        ["أتحقق من مصدره قبل فتحه", "Verify its source before opening it"],
        ["أرسله إلى أصدقائي", "Send it to my friends"]
      ],
      correct: 1,
      explanation: [
        "يجب التحقق من مصدر الرابط وعدم الاعتماد على الرسالة وحدها.",
        "Always verify a link's source instead of trusting the message alone."
      ]
    },
    {
      ar: "ما المقصود بالمصادقة الثنائية؟",
      en: "What does two-factor authentication mean?",
      options: [
        ["استخدام اسمين للحساب", "Using two account names"],
        ["إضافة خطوة تحقق أخرى", "Adding another verification step"],
        ["تغيير صورة الحساب", "Changing the profile picture"]
      ],
      correct: 1,
      explanation: [
        "المصادقة الثنائية تضيف طبقة حماية إضافية للحساب.",
        "Two-factor authentication adds another layer of account protection."
      ]
    },
    {
      ar: "ما التصرف الصحيح عند التعرض للتنمر الإلكتروني؟",
      en: "What should you do if you experience cyberbullying?",
      options: [
        ["الرد بالإساءة", "Respond with abuse"],
        ["نشر بيانات الشخص", "Publish the person's information"],
        ["حفظ الأدلة والإبلاغ وطلب المساعدة", "Keep evidence, report it, and seek help"]
      ],
      correct: 2,
      explanation: [
        "التوثيق والإبلاغ والاستعانة بشخص موثوق خطوات مسؤولة.",
        "Documenting, reporting, and seeking trusted support are responsible steps."
      ]
    },
    {
      ar: "لماذا يجب تحديث التطبيقات؟",
      en: "Why should you update apps?",
      options: [
        ["لإصلاح الثغرات وتحسين الأمان", "To fix vulnerabilities and improve security"],
        ["لزيادة حجم الهاتف فقط", "Only to increase phone storage"],
        ["لإبطاء الجهاز", "To slow down the device"]
      ],
      correct: 0,
      explanation: [
        "التحديثات تعالج مشكلات أمنية وتحسن حماية البرامج.",
        "Updates fix security issues and improve software protection."
      ]
    },
    {
      ar: "ما المعلومات التي لا ينبغي مشاركتها مع الغرباء؟",
      en: "What information should not be shared with strangers?",
      options: [
        ["معلومات الطقس العامة", "General weather information"],
        ["كلمات المرور ورموز التحقق", "Passwords and verification codes"],
        ["معلومات عامة منشورة", "Publicly available information"]
      ],
      correct: 1,
      explanation: [
        "كلمات المرور ورموز التحقق بيانات سرية لا يجب مشاركتها.",
        "Passwords and verification codes are private and should never be shared."
      ]
    },
    {
      ar: "كيف تتحقق من حساب يطلب بياناتك باسم مؤسسة؟",
      en: "How do you verify an account requesting your details in an organization's name?",
      options: [
        ["أرسل البيانات بسرعة", "Send the information quickly"],
        ["أثق بالصورة والشعار فقط", "Trust its picture and logo"],
        ["أتواصل مع المؤسسة من قناتها الرسمية", "Contact the organization through its official channel"]
      ],
      correct: 2,
      explanation: [
        "استخدم وسائل الاتصال الرسمية المستقلة عن الرسالة.",
        "Use official contact methods independent of the message."
      ]
    },
    {
      ar: "ما التصرف المناسب مع تطبيق يطلب صلاحيات غير ضرورية؟",
      en: "What should you do if an app requests unnecessary permissions?",
      options: [
        ["أراجع الصلاحيات وأرفض غير الضروري", "Review permissions and deny unnecessary ones"],
        ["أمنحه جميع الصلاحيات", "Grant every permission"],
        ["أشارك بياناتي معه", "Share my personal details"]
      ],
      correct: 0,
      explanation: [
        "امنح التطبيقات أقل قدر من الصلاحيات اللازمة لوظيفتها.",
        "Give apps only the permissions they need to work."
      ]
    },
    {
      ar: "ما أفضل تصرف عند رؤية محتوى مؤذٍ لشخص آخر؟",
      en: "What is the best response to harmful content targeting someone?",
      options: [
        ["أعيد نشره", "Share it again"],
        ["أبلغ عنه وأتجنب المشاركة", "Report it and avoid sharing it"],
        ["أشارك في السخرية", "Join in mocking the person"]
      ],
      correct: 1,
      explanation: [
        "عدم نشر المحتوى المؤذي والإبلاغ عنه يساعدان في الحد من الضرر.",
        "Avoiding the spread of harmful content and reporting it helps reduce harm."
      ]
    },
    {
      ar: "هل ظهور علامة القفل بجوار عنوان الموقع يضمن أمانه؟",
      en: "Does a lock icon beside a website address guarantee the site is safe?",
      options: [
        ["نعم دائمًا", "Yes, always"],
        ["نعم إذا كان الموقع مشهورًا", "Yes, if the site is famous"],
        ["لا، يجب التحقق من الموقع ومصداقيته أيضًا", "No, you must also verify the website and its legitimacy"]
      ],
      correct: 2,
      explanation: [
        "الاتصال المشفر لا يثبت وحده أن الجهة أو الموقع موثوق.",
        "An encrypted connection alone does not prove that a website is trustworthy."
      ]
    }
  ];

  let currentQuestion = 0;
  let quizScore = 0;
  let quizStarted = false;
  let quizFinished = false;
  let answered = false;

  $("#startQuiz").addEventListener("click", startQuiz);

  function updateQuizLabels() {
    $("#quizScore").textContent = t(
      `النقاط: ${quizScore}`,
      `Score: ${quizScore}`
    );
  }

  function startQuiz() {
    currentQuestion = 0;
    quizScore = 0;
    quizStarted = true;
    quizFinished = false;
    answered = false;

    updateQuizLabels();
    renderQuestion();
  }

  function renderQuestion() {
    if (currentQuestion >= questions.length) {
      finishQuiz();
      return;
    }

    const question = questions[currentQuestion];
    const langIndex = currentLang === "ar" ? 0 : 1;

    $("#questionCounter").textContent = t(
      `السؤال ${currentQuestion + 1} من ${questions.length}`,
      `Question ${currentQuestion + 1} of ${questions.length}`
    );

    $("#quizProgress").style.width =
      `${(currentQuestion / questions.length) * 100}%`;

    const questionTitle = document.createElement("h3");
    questionTitle.className = "question-text";
    questionTitle.textContent = question[langIndex === 0 ? "ar" : "en"];

    const optionsContainer = document.createElement("div");
    optionsContainer.className = "quiz-options";

    question.options.forEach((option, index) => {
      const button = document.createElement("button");
      button.className = "quiz-option";
      button.textContent = option[langIndex];
      button.dataset.index = index;

      button.addEventListener("click", () => {
        answerQuestion(index, question, optionsContainer);
      });

      optionsContainer.appendChild(button);
    });

    const explanation = document.createElement("div");
    explanation.id = "answerExplanation";

    const nextButton = document.createElement("button");
    nextButton.className = "btn btn-primary quiz-next";
    nextButton.id = "nextQuestion";
    nextButton.hidden = true;
    nextButton.textContent = t("السؤال التالي ←", "Next Question →");

    nextButton.addEventListener("click", () => {
      currentQuestion++;
      answered = false;
      renderQuestion();
    });

    const area = $("#quizArea");
    area.replaceChildren(questionTitle, optionsContainer, explanation, nextButton);
  }

  function answerQuestion(selected, question, optionsContainer) {
    if (answered) return;
    answered = true;

    const correct = selected === question.correct;

    if (correct) quizScore++;

    [...optionsContainer.children].forEach((button, index) => {
      button.disabled = true;

      if (index === question.correct) {
        button.classList.add("correct");
      } else if (index === selected) {
        button.classList.add("wrong");
      }
    });

    const explanation = $("#answerExplanation");
    const message = document.createElement("div");
    message.className = "explanation";

    const heading = document.createElement("strong");
    heading.textContent = correct
      ? t("✓ إجابة صحيحة", "✓ Correct Answer")
      : t("✗ إجابة غير صحيحة", "✗ Incorrect Answer");

    const paragraph = document.createElement("p");
    paragraph.textContent =
      question.explanation[currentLang === "ar" ? 0 : 1];

    message.append(heading, paragraph);
    explanation.replaceChildren(message);

    updateQuizLabels();
    $("#nextQuestion").hidden = false;
  }

  function finishQuiz() {
    quizFinished = true;

    const percentage = Math.round((quizScore / questions.length) * 100);
    const pointsEarned = quizScore * 10;

    progress.tests++;
    progress.points += pointsEarned;
    progress.bestScore = Math.max(progress.bestScore, percentage);

    saveProgress();

    $("#questionCounter").textContent = t("اكتمل الاختبار", "Quiz Completed");
    $("#quizProgress").style.width = "100%";

    renderQuizResult();

    $("#achievements").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

  function renderQuizResult() {
    const percentage = Math.round((quizScore / questions.length) * 100);
    const pointsEarned = quizScore * 10;

    const wrapper = document.createElement("div");
    wrapper.className = "quiz-welcome";

    const icon = document.createElement("span");
    icon.textContent = "🏆";

    const heading = document.createElement("h3");
    heading.textContent = t(
      "أحسنت! انتهيت من الاختبار",
      "Well done! You completed the quiz."
    );

    const score = document.createElement("h2");
    score.style.cssText = "color:var(--cyan);font-size:38px";
    score.textContent = `${percentage}%`;

    const details = document.createElement("p");
    details.textContent = t(
      `إجابات صحيحة: ${quizScore} من ${questions.length}`,
      `Correct answers: ${quizScore} out of ${questions.length}`
    );

    const earned = document.createElement("p");
    earned.textContent = t(
      `حصلت على ${pointsEarned} نقطة جديدة.`,
      `You earned ${pointsEarned} new points.`
    );

    const restart = document.createElement("button");
    restart.className = "btn btn-primary";
    restart.textContent = t("أعد الاختبار", "Try Again");
    restart.addEventListener("click", startQuiz);

    wrapper.append(icon, heading, score, details, earned, restart);
    $("#quizArea").replaceChildren(wrapper);

    updateQuizLabels();
  }

  /* ================================
     CERTIFICATE
  ================================= */

  $("#certificateBtn").addEventListener("click", () => {
    const name = $("#certificateName").value.trim();

    if (!name) {
      showNotice(t("من فضلك اكتب اسمك أولًا.", "Please enter your name first."));
      return;
    }

    const certificate = document.createElement("div");
    certificate.className = "certificate";

    const brand = document.createElement("p");
    brand.textContent = "🛡️ AMANAK ONLINE";

    const title = document.createElement("h2");
    title.textContent = t("شهادة الوعي الرقمي", "Digital Awareness Certificate");

    const intro = document.createElement("p");
    intro.textContent = t(
      "تشهد منصة أمانك أونلاين بأن",
      "AMANAK ONLINE certifies that"
    );

    const student = document.createElement("strong");
    student.textContent = name;

    const description = document.createElement("p");
    description.textContent = t(
      "قد أكمل تجربة تعليمية توعوية في مجال الأمان الرقمي.",
      "has completed an educational experience in digital safety awareness."
    );

    const closing = document.createElement("p");
    closing.className = "certificate-subtitle";
    closing.textContent = t(
      "معًا نحو عالم رقمي أكثر أمانًا ووعيًا.",
      "Together toward a safer and more aware digital world."
    );

    const date = document.createElement("p");
    date.textContent = `AMANAK ONLINE | ${new Date().getFullYear()}`;

    certificate.append(
      brand, title, intro, student, description, closing, date
    );

    const printButton = document.createElement("button");
    printButton.className = "btn btn-primary";
    printButton.style.marginTop = "15px";
    printButton.textContent = t("🖨️ طباعة الشهادة", "🖨️ Print Certificate");
    printButton.addEventListener("click", () => window.print());

    const area = $("#certificateArea");
    area.replaceChildren(certificate, printButton);

    certificate.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  });

  /* ================================
     INITIALIZE
  ================================= */

  updateAchievements();
  applyLanguage();
  evaluatePassword();
  updatePrivacyProgress();
});
