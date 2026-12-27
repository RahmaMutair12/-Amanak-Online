
/* =========================================
   AMANAK ONLINE - INTERACTIVE SYSTEM
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];

  /* =====================================
     SAVED PROGRESS
  ===================================== */

  const STORAGE_KEY = "amanakCompetitionProgress";

  const defaultProgress = {
    points: 0,
    tests: 0,
    badges: [],
    bestScore: 0
  };

  let progress = defaultProgress;

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && typeof saved === "object") {
      progress = {
        ...defaultProgress,
        ...saved,
        badges: Array.isArray(saved.badges) ? saved.badges : []
      };
    }
  } catch (error) {
    console.warn("تعذر قراءة التقدم المحفوظ.");
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (error) {
      console.warn("تعذر حفظ التقدم على هذا الجهاز.");
    }
    updateAchievements();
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

  /* =====================================
     MOBILE MENU
  ===================================== */

  const menuToggle = $("#menuToggle");
  const navLinks = $("#navLinks");

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  $$(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", event => {
    if (!event.target.closest(".navbar")) {
      navLinks.classList.remove("open");
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });

  /* =====================================
     NAVIGATION ACTIVE LINK
  ===================================== */

  const sections = $$("main section[id]");
  const navAnchors = $$(".nav-links a");

  function activateNavigation() {
    let current = "home";

    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 150) {
        current = section.id;
      }
    });

    navAnchors.forEach(link => {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === "#" + current
      );
    });
  }

  window.addEventListener("scroll", activateNavigation);
  activateNavigation();

  /* =====================================
     BACK TO TOP
  ===================================== */

  const backToTop = $("#backToTop");

  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("show", window.scrollY > 450);
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

  /* =====================================
     LANGUAGE BUTTON
  ===================================== */

  $("#languageBtn").addEventListener("click", () => {
    showNotice(
      "النسخة الحالية باللغة العربية. سنضيف ترجمة إنجليزية كاملة في إصدار مستقل."
    );
  });

  function showNotice(message) {
    let notice = $("#amanakNotice");

    if (!notice) {
      notice = document.createElement("div");
      notice.id = "amanakNotice";
      notice.style.cssText = `
        position:fixed;
        bottom:75px;
        right:50%;
        transform:translateX(50%);
        z-index:2000;
        max-width:90%;
        width:max-content;
        background:#0b2450;
        color:#fff;
        border:1px solid #00dcff;
        border-radius:12px;
        padding:12px 20px;
        font-size:13px;
        box-shadow:0 8px 30px #0008;
        text-align:center;
      `;
      document.body.appendChild(notice);
    }

    notice.textContent = message;
    notice.style.display = "block";

    clearTimeout(notice.timer);
    notice.timer = setTimeout(() => {
      notice.style.display = "none";
    }, 3500);
  }

  /* =====================================
     SMART MESSAGE ANALYZER
  ===================================== */

  const messageInput = $("#messageInput");
  const analysisResult = $("#analysisResult");

  $("#sampleBtn").addEventListener("click", () => {
    messageInput.value =
      "مبروك! لقد ربحت جائزة مجانية. اضغط على الرابط فورًا وأدخل كلمة المرور وبيانات حسابك لاستلام الجائزة.";
    messageInput.focus();
  });

  $("#analyzeBtn").addEventListener("click", analyzeMessage);

  function analyzeMessage() {
    const message = messageInput.value.trim();

    if (!message) {
      analysisResult.className = "result-box warning";
      analysisResult.innerHTML = `
        <span class="result-icon">⚠️</span>
        <div><h4>أدخل نصًا أولًا</h4><p>اكتب رسالة أو رابطًا تجريبيًا للتحليل.</p></div>
      `;
      return;
    }

    if (message.length > 5000) {
      analysisResult.className = "result-box warning";
      analysisResult.textContent = "النص طويل جدًا. أدخل نصًا أقصر للتحليل.";
      return;
    }

    const indicators = [
      {
        name: "وعود بجوائز مجانية",
        words: ["ربحت جائزة", "مبروك", "جائزة مجانية", "فزت بجائزة", "prize", "winner"],
        weight: 2
      },
      {
        name: "طلب كلمات المرور أو بيانات الحساب",
        words: ["كلمة المرور", "بيانات حسابك", "بيانات الدخول", "password", "login details"],
        weight: 4
      },
      {
        name: "الضغط والاستعجال",
        words: ["فورًا", "بسرعة", "خلال دقائق", "آخر فرصة", "عاجل", "immediately"],
        weight: 2
      },
      {
        name: "طلب بيانات مالية",
        words: ["رقم البطاقة", "بيانات بنكية", "الحساب البنكي", "تحويل الأموال", "bank details"],
        weight: 4
      },
      {
        name: "روابط غير واضحة",
        words: ["اضغط هنا", "click here", "افتح الرابط", "رابط الاستلام"],
        weight: 2
      },
      {
        name: "انتحال جهة موثوقة",
        words: ["حسابك سيتم إغلاقه", "تأكيد هويتك", "تحديث بياناتك", "verify your account"],
        weight: 3
      }
    ];

    const lower = message.toLowerCase();
    let score = 0;
    const findings = [];

    indicators.forEach(item => {
      const found = item.words.some(word => lower.includes(word.toLowerCase()));

      if (found) {
        score += item.weight;
        findings.push(item.name);
      }
    });

    const hasURL = /https?:\/\/|www\./i.test(message);

    if (hasURL) {
      score += 1;
      findings.push("وجود رابط يحتاج إلى التحقق من مصدره");
    }

    score = Math.min(score, 10);

    let level;
    let icon;
    let explanation;
    let resultClass;

    if (score >= 7) {
      level = "مؤشرات خطر مرتفعة";
      icon = "🚨";
      explanation = "توجد عدة علامات تستدعي الحذر. لا تضغط على الروابط ولا تشارك أي بيانات.";
      resultClass = "warning";
    } else if (score >= 3) {
      level = "مؤشرات تستحق الانتباه";
      icon = "⚠️";
      explanation = "هناك بعض العلامات التي تحتاج إلى التحقق من مصدر الرسالة قبل التفاعل معها.";
      resultClass = "warning";
    } else {
      level = "مؤشرات محدودة في النص";
      icon = "🔍";
      explanation = "لم تظهر مؤشرات كثيرة في النص، لكن هذا لا يعني أن الرسالة آمنة.";
      resultClass = "safe";
    }

    const findingsHTML = findings.length
      ? findings.map(item => `<li>${escapeHTML(item)}</li>`).join("")
      : "<li>لم يتم العثور على مؤشرات واضحة من القواعد الحالية.</li>";

    analysisResult.className = "result-box " + resultClass;

    analysisResult.innerHTML = `
      <span class="result-icon">${icon}</span>
      <div>
        <h4>${level}</h4>
        <p>${explanation}</p>
        <p><strong>مؤشر التحليل: ${score}/10</strong></p>
        <br>
        <strong>الملاحظات:</strong>
        <ul>${findingsHTML}</ul>
        <p style="margin-top:12px">
          <strong>النصيحة:</strong>
          تحقق من الجهة عبر موقعها الرسمي، ولا تشارك كلمات المرور أو رموز التحقق.
        </p>
      </div>
    `;

    addPoints(2);
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[char]);
  }

  /* =====================================
     PASSWORD STRENGTH LAB
  ===================================== */

  const passwordInput = $("#passwordInput");
  const strengthBar = $("#strengthBar");
  const strengthText = $("#strengthText");

  $("#togglePassword").addEventListener("click", () => {
    const hidden = passwordInput.type === "password";
    passwordInput.type = hidden ? "text" : "password";
    $("#togglePassword").textContent = hidden ? "🙈" : "👁";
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
      element.textContent = (passed ? "✓ " : "○ ") +
        element.textContent.substring(2);

      if (passed) score++;
    });

    const percentage = score * 20;
    strengthBar.style.width = percentage + "%";

    const labels = [
      "لم يتم التقييم بعد",
      "ضعيفة جدًا",
      "ضعيفة",
      "متوسطة",
      "جيدة",
      "ممتازة من حيث الخصائص"
    ];

    strengthText.textContent = value
      ? labels[score]
      : labels[0];
  }

  /* =====================================
     PRIVACY CHECKLIST
  ===================================== */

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
    console.warn("تعذر تحميل قائمة الخصوصية.");
  }

  function updatePrivacyProgress() {
    const checked = privacyChecks.filter(item => item.checked).length;
    const percentage = Math.round(
      (checked / privacyChecks.length) * 100
    );

    $("#privacyPercent").textContent = percentage + "%";
    $("#privacyBar").style.width = percentage + "%";

    try {
      localStorage.setItem(
        CHECKLIST_KEY,
        JSON.stringify(privacyChecks.map(item => item.checked))
      );
    } catch (error) {
      console.warn("تعذر حفظ قائمة الخصوصية.");
    }
  }

  privacyChecks.forEach(item => {
    item.addEventListener("change", updatePrivacyProgress);
  });

  updatePrivacyProgress();

  /* =====================================
     CYBERBULLYING SCENARIO
  ===================================== */

  $$(".scenario-option").forEach(button => {
    button.addEventListener("click", () => {
      const buttons = $$(".scenario-option");
      buttons.forEach(item => item.disabled = true);

      const correct = button.dataset.correct === "true";

      $("#scenarioFeedback").textContent = correct
        ? "✓ إجابة صحيحة! الاحتفاظ بالأدلة والإبلاغ وطلب المساعدة تصرف مسؤول."
        : "ليست الإجابة الصحيحة. الأفضل عدم الانتقام، والاحتفاظ بالأدلة وطلب المساعدة.";

      button.style.borderColor = correct ? "#27e6a1" : "#ff667d";

      if (correct) addPoints(5);
    });
  });

  /* =====================================
     QUIZ DATABASE
  ===================================== */

  const questions = [
    {
      question: "ما أفضل طريقة لحماية حسابك؟",
      options: [
        "استخدام كلمة مرور قوية وفريدة",
        "مشاركة كلمة المرور مع الأصدقاء",
        "استخدام كلمة واحدة في كل المواقع"
      ],
      correct: 0,
      explanation: "كلمة المرور القوية والفريدة تقلل خطر الوصول غير المصرح به."
    },
    {
      question: "ماذا تفعل عند وصول رابط مجهول؟",
      options: [
        "أضغط عليه فورًا",
        "أتحقق من مصدره قبل فتحه",
        "أرسله إلى أصدقائي"
      ],
      correct: 1,
      explanation: "يجب التحقق من مصدر الرابط وعدم الاعتماد على الرسائل وحدها."
    },
    {
      question: "ما المقصود بالمصادقة الثنائية؟",
      options: [
        "استخدام اسمين للحساب",
        "إضافة خطوة تحقق أخرى",
        "تغيير صورة الحساب"
      ],
      correct: 1,
      explanation: "المصادقة الثنائية تضيف طبقة حماية إضافية."
    },
    {
      question: "ما التصرف الصحيح عند التعرض للتنمر الإلكتروني؟",
      options: [
        "الرد بالإساءة",
        "نشر بيانات الشخص",
        "حفظ الأدلة والإبلاغ وطلب المساعدة"
      ],
      correct: 2,
      explanation: "التوثيق والإبلاغ والاستعانة بشخص موثوق خطوات مسؤولة."
    },
    {
      question: "لماذا يجب تحديث التطبيقات؟",
      options: [
        "لإصلاح الثغرات وتحسين الأمان",
        "لزيادة حجم الهاتف فقط",
        "لإبطاء الجهاز"
      ],
      correct: 0,
      explanation: "التحديثات تعالج مشكلات أمنية وتحسن حماية البرامج."
    },
    {
      question: "ما المعلومات التي لا ينبغي مشاركتها مع الغرباء؟",
      options: [
        "معلومات الطقس العامة",
        "كلمات المرور ورموز التحقق",
        "معلومات عامة منشورة"
      ],
      correct: 1,
      explanation: "كلمات المرور ورموز التحقق بيانات سرية لا يجب مشاركتها."
    },
    {
      question: "كيف تتحقق من حساب يطلب بياناتك باسم مؤسسة؟",
      options: [
        "أرسل البيانات بسرعة",
        "أثق بالصورة والشعار فقط",
        "أتواصل مع المؤسسة من قناتها الرسمية"
      ],
      correct: 2,
      explanation: "استخدم وسائل الاتصال الرسمية المستقلة عن الرسالة."
    },
    {
      question: "ما التصرف المناسب مع تطبيق يطلب صلاحيات غير ضرورية؟",
      options: [
        "أراجع الصلاحيات وأرفض غير الضروري",
        "أمنحه جميع الصلاحيات",
        "أشارك بياناتي معه"
      ],
      correct: 0,
      explanation: "امنح التطبيقات أقل قدر من الصلاحيات اللازمة لوظيفتها."
    },
    {
      question: "ما أفضل تصرف عند رؤية محتوى مؤذٍ لشخص آخر؟",
      options: [
        "أعيد نشره",
        "أبلغ عنه وأتجنب المشاركة",
        "أشارك في السخرية"
      ],
      correct: 1,
      explanation: "عدم نشر المحتوى المؤذي والإبلاغ عنه يساعدان في الحد من الضرر."
    },
    {
      question: "هل ظهور علامة القفل بجوار عنوان الموقع يضمن أمانه؟",
      options: [
        "نعم دائمًا",
        "نعم إذا كان الموقع مشهورًا",
        "لا، يجب التحقق من الموقع ومصداقيته أيضًا"
      ],
      correct: 2,
      explanation: "الاتصال المشفر لا يثبت وحده أن الجهة أو الموقع موثوق."
    }
  ];

  let currentQuestion = 0;
  let quizScore = 0;
  let answered = false;

  $("#startQuiz").addEventListener("click", startQuiz);

  function startQuiz() {
    currentQuestion = 0;
    quizScore = 0;
    answered = false;

    $("#quizScore").textContent = "النقاط: 0";
    renderQuestion();
  }

  function renderQuestion() {
    if (currentQuestion >= questions.length) {
      showQuizResult();
      return;
    }

    const question = questions[currentQuestion];
    const percentage = (currentQuestion / questions.length) * 100;

    $("#questionCounter").textContent =
      `السؤال ${currentQuestion + 1} من ${questions.length}`;

    $("#quizProgress").style.width = percentage + "%";

    $("#quizArea").innerHTML = `
      <h3 class="question-text">${question.question}</h3>
      <div class="quiz-options">
        ${question.options.map((option, index) => `
          <button class="quiz-option" data-index="${index}">
            ${escapeHTML(option)}
          </button>
        `).join("")}
      </div>
      <div id="answerExplanation"></div>
      <button class="btn btn-primary quiz-next" id="nextQuestion" hidden>
        السؤال التالي ←
      </button>
    `;

    $$(".quiz-option").forEach(button => {
      button.addEventListener("click", () => {
        if (answered) return;

        answered = true;

        const selected = Number(button.dataset.index);
        const isCorrect = selected === question.correct;

        if (isCorrect) quizScore++;

        $$(".quiz-option").forEach((option, index) => {
          option.disabled = true;

          if (index === question.correct) {
            option.classList.add("correct");
          } else if (index === selected) {
            option.classList.add("wrong");
          }
        });

        $("#answerExplanation").innerHTML = `
          <div class="explanation">
            <strong>${isCorrect ? "✓ إجابة صحيحة" : "✗ إجابة غير صحيحة"}</strong>
            <p>${question.explanation}</p>
          </div>
        `;

        $("#quizScore").textContent =
          `النقاط: ${quizScore}`;

        $("#nextQuestion").hidden = false;
      });
    });

    $("#nextQuestion").addEventListener("click", () => {
      currentQuestion++;
      answered = false;
      renderQuestion();
    });
  }

  function showQuizResult() {
    const percentage = Math.round(
      (quizScore / questions.length) * 100
    );

    const pointsEarned = quizScore * 10;

    progress.tests++;
    progress.points += pointsEarned;
    progress.bestScore = Math.max(progress.bestScore, percentage);

    saveProgress();

    $("#questionCounter").textContent = "اكتمل الاختبار";
    $("#quizProgress").style.width = "100%";

    $("#quizArea").innerHTML = `
      <div class="quiz-welcome">
        <span>🏆</span>
        <h3>أحسنت! انتهيت من الاختبار</h3>
        <h2 style="color:var(--cyan);font-size:38px">${percentage}%</h2>
        <p>إجابات صحيحة: ${quizScore} من ${questions.length}</p>
        <p>حصلت على ${pointsEarned} نقطة جديدة.</p>
        <button class="btn btn-primary" id="restartQuiz">أعد الاختبار</button>
      </div>
    `;

    $("#restartQuiz").addEventListener("click", startQuiz);

    $("#achievements").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

  /* =====================================
     POINTS SYSTEM
  ===================================== */

  function addPoints(amount) {
    progress.points += amount;
    saveProgress();
  }

  /* =====================================
     CERTIFICATE
  ===================================== */

  $("#certificateBtn").addEventListener("click", () => {
    const name = $("#certificateName").value.trim();

    if (!name) {
      showNotice("من فضلك اكتب اسمك أولًا.");
      return;
    }

    const certificateArea = $("#certificateArea");

    certificateArea.innerHTML = `
      <div class="certificate">
        <p>🛡️ AMANAK ONLINE</p>
        <h2>شهادة الوعي الرقمي</h2>
        <p>تشهد منصة أمانك أونلاين بأن</p>
        <strong>${escapeHTML(name)}</strong>
        <p>قد أكمل تجربة تعليمية توعوية في مجال الأمان الرقمي.</p>
        <p>معًا نحو عالم رقمي أكثر أمانًا ووعيًا.</p>
        <p>AMANAK ONLINE | 2026</p>
      </div>
      <button class="btn btn-primary" id="printCertificate" style="margin-top:15px">
        🖨️ طباعة الشهادة
      </button>
    `;

    $("#printCertificate").addEventListener("click", () => {
      window.print();
    });
  });

  /* =====================================
     INITIALIZE
  ===================================== */

  updateAchievements();
  evaluatePassword();

});
