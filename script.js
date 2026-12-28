
let currentLanguage = "ar";
let totalPoints = 0;
let completedQuizzes = 0;
let earnedBadges = [];

const langBtn = document.getElementById("langBtn");
const menuBtn = document.getElementById("menuBtn");
const mainNav = document.getElementById("mainNav");

const passwordInput = document.getElementById("passwordInput");
const strengthBar = document.getElementById("strengthBar");
const passwordResult = document.getElementById("passwordResult");
const togglePassword = document.getElementById("togglePassword");

/* TOAST */

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(window.toastTimer);

  window.toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

/* LANGUAGE */

function changeLanguage(language) {
  currentLanguage = language;

  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-ar][data-en]").forEach(element => {
    element.textContent = element.dataset[language];
  });

  if (langBtn) {
    langBtn.textContent = language === "ar" ? "EN" : "AR";
  }

  if (passwordInput) {
    passwordInput.placeholder = language === "ar"
      ? "••••••••"
      : "Enter a sample password";
  }

  const studentName = document.getElementById("studentName");

  if (studentName) {
    studentName.placeholder = language === "ar"
      ? "اكتب اسمك هنا"
      : "Enter your name";
  }

  updatePasswordStrength();
  updateChecklist();
  renderPhishing();
  updateScenarioLanguage();
  updateQuizLanguage();
}

if (langBtn) {
  langBtn.addEventListener("click", () => {
    changeLanguage(currentLanguage === "ar" ? "en" : "ar");
  });
}

/* MOBILE MENU */

if (menuBtn && mainNav) {
  const setMenuState = (isOpen) => {
    mainNav.classList.toggle("show", isOpen);
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.setAttribute("aria-label", isOpen ? "إغلاق القائمة" : "فتح القائمة");
    menuBtn.innerHTML = isOpen
      ? '<i class="bi bi-x-lg" aria-hidden="true"></i>'
      : '<i class="bi bi-list" aria-hidden="true"></i>';
  };

  // Handle touch and mouse activation through the native button click.
  menuBtn.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    setMenuState(!mainNav.classList.contains("show"));
  });

  mainNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenuState(false);
  });

  document.addEventListener("click", (event) => {
    if (!mainNav.contains(event.target) && !menuBtn.contains(event.target)) {
      setMenuState(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenuState(false);
  });
}

/* SCROLL PROGRESS */

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;

  const pageHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

  const progress = pageHeight > 0
    ? (scrollTop / pageHeight) * 100
    : 0;

  const progressBar = document.getElementById("scrollProgress");

  if (progressBar) {
    progressBar.style.width = progress + "%";
  }
});

/* PASSWORD CHECKER */

function updatePasswordStrength() {
  if (!passwordInput || !strengthBar || !passwordResult) return;

  const password = passwordInput.value;

  if (!password) {
    strengthBar.style.width = "0%";

    passwordResult.textContent = currentLanguage === "ar"
      ? "أدخل كلمة مرور لتقييمها"
      : "Enter a password to evaluate";

    return;
  }

  // Educational estimate only: length and character variety are not a full security audit.
  const commonPasswords = new Set([
    "password", "password123", "12345678", "123456789", "qwerty123",
    "admin123", "welcome123", "iloveyou"
  ]);
  const normalized = password.toLowerCase();
  const looksCommon = commonPasswords.has(normalized);
  let score = 0;

  if (password.length >= 12) score++;
  if (password.length >= 16) score += 2;
  if (password.length >= 20) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  if (looksCommon) score = 0;

  const percentage = Math.min((score / 8) * 100, 100);
  strengthBar.style.width = percentage + "%";

  let message;
  if (looksCommon || password.length < 12 || score <= 3) {
    message = currentLanguage === "ar"
      ? "تحتاج إلى تحسين — جرّب عبارة مرور أطول وفريدة"
      : "Needs improvement — try a longer, unique passphrase";
  } else if (password.length >= 16 && score >= 6) {
    message = currentLanguage === "ar"
      ? "تبدو أفضل مبدئيًا — استخدمها لحساب واحد فقط"
      : "Looks stronger as a first estimate — use it for one account only";
  } else {
    message = currentLanguage === "ar"
      ? "متوسطة مبدئيًا — اجعلها أطول وفريدة"
      : "Moderate estimate — make it longer and unique";
  }

  passwordResult.textContent = message;
}

if (passwordInput) {
  passwordInput.addEventListener("input", updatePasswordStrength);
}

/* SHOW / HIDE PASSWORD */

if (togglePassword && passwordInput) {
  togglePassword.addEventListener("click", () => {
    const isPassword = passwordInput.type === "password";

    passwordInput.type = isPassword ? "text" : "password";

    togglePassword.innerHTML = isPassword
      ? '<i class="bi bi-eye-slash"></i>'
      : '<i class="bi bi-eye"></i>';
  });
}

/* CHECKLIST */

const safetyChecks = document.querySelectorAll(".safety-check");
let checklistCelebrated = false;

function updateChecklist() {
  const checked = document.querySelectorAll(".safety-check:checked").length;
  const total = safetyChecks.length;

  const percentage = total
    ? Math.round((checked / total) * 100)
    : 0;

  const percentElement = document.getElementById("checkPercent");
  const barElement = document.getElementById("checkBar");

  if (percentElement) percentElement.textContent = percentage + "%";
  if (barElement) barElement.style.width = percentage + "%";

  if (percentage === 100 && !checklistCelebrated) {
    checklistCelebrated = true;
    unlockBadge("safe");

    showToast(currentLanguage === "ar"
      ? "أكملت قائمة الأمان!"
      : "Safety checklist completed!");
  }

  if (percentage < 100) checklistCelebrated = false;
}

safetyChecks.forEach(check => {
  check.addEventListener("change", updateChecklist);
});

/* ACHIEVEMENTS */

function updateAchievements() {
  const points = document.getElementById("totalPoints");
  const quizzes = document.getElementById("completedQuizzes");
  const badges = document.getElementById("badgeCount");

  if (points) points.textContent = totalPoints;
  if (quizzes) quizzes.textContent = completedQuizzes;
  if (badges) badges.textContent = earnedBadges.length;
}

function unlockBadge(type) {
  if (earnedBadges.includes(type)) return;

  earnedBadges.push(type);

  const badgeItems = document.querySelectorAll(".badge-item");

  const badgeIndex = {
    safe: 0,
    expert: 1,
    champion: 2
  }[type];

  if (badgeItems[badgeIndex]) {
    badgeItems[badgeIndex].classList.remove("locked");
  }

  updateAchievements();
}

/* PHISHING SIMULATOR */

const phishingScenarios = [
  {
    title: "مبروك! ربحت جائزة قيمة!",
    titleEn: "Congratulations! You won a prize!",
    text: "اضغط على الرابط وأدخل بياناتك لاستلام جائزتك فورًا.",
    textEn: "Click the link and enter your details to claim your prize.",
    options: [
      { ar: "أدخل بياناتي فورًا", en: "Enter my details immediately", correct: false },
      { ar: "أتحقق من مصدر الرسالة أولًا", en: "Check the sender first", correct: true }
    ],
    feedback: "أحسنت! الجوائز المفاجئة قد تكون وسيلة للتصيد.",
    feedbackEn: "Correct! Unexpected prizes may be phishing attempts."
  },
  {
    title: "رسالة تطلب تحديث بيانات حسابك",
    titleEn: "A message asks you to update your account details",
    text: "تطلب منك الرسالة الضغط على رابط لتأكيد بياناتك.",
    textEn: "The message asks you to click a link to confirm your details.",
    options: [
      { ar: "أضغط على الرابط", en: "Click the link", correct: false },
      { ar: "أفتح الموقع الرسمي بنفسي", en: "Open the official website myself", correct: true }
    ],
    feedback: "صحيح! استخدم الموقع الرسمي بدل الروابط المجهولة.",
    feedbackEn: "Correct! Use the official website instead of unknown links."
  },
  {
    title: "شخص مجهول يطلب رمز التحقق",
    titleEn: "A stranger asks for your verification code",
    text: "يخبرك أنه يحتاج الرمز لمساعدتك في حل مشكلة.",
    textEn: "They claim they need the code to help solve a problem.",
    options: [
      { ar: "أرسل له الرمز", en: "Send the code", correct: false },
      { ar: "لا أشارك الرمز مع أي شخص", en: "Never share the code", correct: true }
    ],
    feedback: "ممتاز! رمز التحقق خاص بك ولا يجب مشاركته.",
    feedbackEn: "Excellent! Your verification code must stay private."
  }
];

let phishingIndex = 0;
let phishingAnswered = false;

function renderPhishing() {
  const scenario = phishingScenarios[phishingIndex];
  if (!scenario) return;

  const title = document.getElementById("phishingTitle");
  const text = document.getElementById("phishingText");
  const options = document.getElementById("phishingOptions");
  const feedback = document.getElementById("phishingFeedback");

  if (!title || !text || !options || !feedback) return;

  title.textContent = currentLanguage === "ar"
    ? scenario.title
    : scenario.titleEn;

  text.textContent = currentLanguage === "ar"
    ? scenario.text
    : scenario.textEn;

  feedback.textContent = "";
  phishingAnswered = false;
  options.innerHTML = "";

  scenario.options.forEach(option => {
    const button = document.createElement("button");

    button.className = "choice-btn";
    button.textContent = currentLanguage === "ar"
      ? option.ar
      : option.en;

    button.addEventListener("click", () => {
      if (phishingAnswered) return;

      phishingAnswered = true;

      options.querySelectorAll("button").forEach(btn => {
        btn.disabled = true;
      });

      if (option.correct) {
        button.classList.add("correct");
        totalPoints += 10;

        feedback.textContent = currentLanguage === "ar"
          ? scenario.feedback
          : scenario.feedbackEn;

        unlockBadge("expert");
      } else {
        button.classList.add("wrong");

        const correctButton = [...options.children].find((btn, index) =>
          scenario.options[index].correct
        );

        if (correctButton) correctButton.classList.add("correct");

        feedback.textContent = currentLanguage === "ar"
          ? "إجابة غير صحيحة. حاول اكتشاف العلامات المشبوهة."
          : "Incorrect. Try to identify suspicious signs.";
      }

      updateAchievements();
    });

    options.appendChild(button);
  });
}

const nextPhishing = document.getElementById("nextPhishing");

if (nextPhishing) {
  nextPhishing.addEventListener("click", () => {
    phishingIndex++;

    if (phishingIndex >= phishingScenarios.length) {
      phishingIndex = 0;
    }

    renderPhishing();
  });
}

/* QUIZ QUESTIONS */

const quizQuestions = [
  {
    question: "ما أفضل طريقة لحماية حسابك؟",
    questionEn: "What is the best way to protect your account?",
    options: [
      "استخدام كلمة مرور قوية",
      "مشاركة كلمة المرور",
      "استخدام كلمة مرور واحدة للجميع"
    ],
    optionsEn: [
      "Use a strong password",
      "Share your password",
      "Use one password for everything"
    ],
    correct: 0
  },
  {
    question: "ماذا تفعل عند وصول رابط مجهول؟",
    questionEn: "What should you do when you receive an unknown link?",
    options: [
      "أفتحه فورًا",
      "أتحقق من مصدره",
      "أرسل بياناتي"
    ],
    optionsEn: [
      "Open it immediately",
      "Check its source",
      "Send my details"
    ],
    correct: 1
  },
  {
    question: "ما المقصود بالمصادقة الثنائية؟",
    questionEn: "What is two-factor authentication?",
    options: [
      "خطوتان للتحقق من الهوية",
      "كلمة مرور قصيرة",
      "إلغاء حماية الحساب"
    ],
    optionsEn: [
      "Two steps to verify identity",
      "A short password",
      "Removing account protection"
    ],
    correct: 0
  },
  {
    question: "هل يجب مشاركة رمز التحقق؟",
    questionEn: "Should you share your verification code?",
    options: [
      "نعم مع الجميع",
      "نعم مع الأصدقاء",
      "لا، يجب الحفاظ عليه سرًا"
    ],
    optionsEn: [
      "Yes, with everyone",
      "Yes, with friends",
      "No, keep it private"
    ],
    correct: 2
  },
  {
    question: "ما التصرف الصحيح عند الاشتباه في رسالة احتيالية؟",
    questionEn: "What should you do when you suspect a scam message?",
    options: [
      "أضغط على الرابط",
      "أتجاهلها وأبلغ عنها",
      "أرسل بياناتي"
    ],
    optionsEn: [
      "Click the link",
      "Ignore and report it",
      "Send my details"
    ],
    correct: 1
  }
];

let currentQuestion = 0;
let quizScore = 0;
let questionAnswered = false;

const quizStart = document.getElementById("quizStart");
const quizArea = document.getElementById("quizArea");
const quizResult = document.getElementById("quizResult");

function updateQuizLanguage() {
  if (quizArea && !quizArea.classList.contains("d-none")) {
    showQuestion();
  }
}

function startQuiz() {
  currentQuestion = 0;
  quizScore = 0;

  quizStart.classList.add("d-none");
  quizResult.classList.add("d-none");
  quizArea.classList.remove("d-none");

  showQuestion();
}

function showQuestion() {
  const question = quizQuestions[currentQuestion];
  if (!question) return;

  questionAnswered = false;

  const questionElement = document.getElementById("quizQuestion");
  const optionsElement = document.getElementById("quizOptions");
  const counter = document.getElementById("quizCounter");
  const score = document.getElementById("quizScore");
  const feedback = document.getElementById("quizFeedback");
  const nextButton = document.getElementById("nextQuestion");
  const progress = document.getElementById("quizProgressBar");

  questionElement.textContent = currentLanguage === "ar"
    ? question.question
    : question.questionEn;

  counter.textContent = currentLanguage === "ar"
    ? `السؤال ${currentQuestion + 1} من 5`
    : `Question ${currentQuestion + 1} of 5`;

  score.textContent = quizScore;
  progress.style.width = ((currentQuestion + 1) / 5) * 100 + "%";
  feedback.textContent = "";
  nextButton.disabled = true;

  nextButton.textContent = currentLanguage === "ar"
    ? "السؤال التالي"
    : "Next question";

  optionsElement.innerHTML = "";

  const options = currentLanguage === "ar"
    ? question.options
    : question.optionsEn;

  options.forEach((option, index) => {
    const button = document.createElement("button");

    button.className = "choice-btn";
    button.textContent = option;

    button.addEventListener("click", () => {
      if (questionAnswered) return;

      questionAnswered = true;

      const correct = index === question.correct;

      optionsElement.querySelectorAll("button").forEach((btn, i) => {
        btn.disabled = true;

        if (i === question.correct) {
          btn.classList.add("correct");
        }
      });

      if (correct) {
        quizScore++;
        totalPoints += 10;

        feedback.textContent = currentLanguage === "ar"
          ? "إجابة صحيحة! أحسنت."
          : "Correct answer! Well done.";
      } else {
        button.classList.add("wrong");

        feedback.textContent = currentLanguage === "ar"
          ? "إجابة غير صحيحة. حاول في السؤال التالي."
          : "Incorrect answer. Try the next question.";
      }

      score.textContent = quizScore;
      nextButton.disabled = false;

      if (currentQuestion === 4) {
        nextButton.textContent = currentLanguage === "ar"
          ? "عرض النتيجة"
          : "Show result";
      }

      updateAchievements();
    });

    optionsElement.appendChild(button);
  });
}

function showQuizResult() {
  quizArea.classList.add("d-none");
  quizResult.classList.remove("d-none");

  document.getElementById("finalScore").textContent = quizScore;

  const message = document.getElementById("resultMessage");

  if (currentLanguage === "ar") {
    message.textContent = quizScore >= 4
      ? "رائع! لديك وعي رقمي ممتاز."
      : "استمر في التعلم وستصبح أكثر وعيًا.";
  } else {
    message.textContent = quizScore >= 4
      ? "Excellent! You have great digital awareness."
      : "Keep learning to improve your digital awareness.";
  }

  completedQuizzes++;

  if (quizScore >= 3) unlockBadge("champion");

  updateAchievements();
}

const startQuizButton = document.getElementById("startQuiz");

if (startQuizButton) {
  startQuizButton.addEventListener("click", startQuiz);
}

const nextQuestionButton = document.getElementById("nextQuestion");

if (nextQuestionButton) {
  nextQuestionButton.addEventListener("click", () => {
    if (!questionAnswered) return;

    if (currentQuestion < quizQuestions.length - 1) {
      currentQuestion++;
      showQuestion();
    } else {
      showQuizResult();
    }
  });
}

const restartQuizButton = document.getElementById("restartQuiz");

if (restartQuizButton) {
  restartQuizButton.addEventListener("click", startQuiz);
}

/* SCENARIO */

function updateScenarioLanguage() {
  const buttons = document.querySelectorAll("#scenarioOptions .choice-btn");

  buttons.forEach(button => {
    if (currentLanguage === "en") {
      button.textContent = button.dataset.en || button.textContent;
    } else {
      button.textContent = button.dataset.ar || button.textContent;
    }
  });
}

document.querySelectorAll("#scenarioOptions .choice-btn").forEach(button => {
  button.dataset.ar = button.textContent;
  button.dataset.en = button.textContent;

  button.addEventListener("click", () => {
    const allButtons = document.querySelectorAll("#scenarioOptions .choice-btn");

    allButtons.forEach(btn => {
      btn.disabled = true;
    });

    const feedback = document.getElementById("scenarioFeedback");

    if (button.dataset.correct === "true") {
      button.classList.add("correct");

      feedback.textContent = currentLanguage === "ar"
        ? button.dataset.feedback
        : button.dataset.feedbackEn;

      totalPoints += 10;
      unlockBadge("safe");
    } else {
      button.classList.add("wrong");

      feedback.textContent = currentLanguage === "ar"
        ? button.dataset.feedback
        : button.dataset.feedbackEn;
    }

    updateAchievements();
  });
});

/* CERTIFICATE */

const certificateBtn = document.getElementById("certificateBtn");

if (certificateBtn) {
  certificateBtn.addEventListener("click", () => {
    const nameInput = document.getElementById("studentName");
    const message = document.getElementById("certificateMessage");
    const name = nameInput.value.trim();

    if (!name) {
      message.textContent = currentLanguage === "ar"
        ? "من فضلك اكتب اسمك أولًا."
        : "Please enter your name first.";
      return;
    }

    const safeName = name.replace(/[<>&"]/g, "");
    const certificateWindow = window.open("", "_blank");

    if (!certificateWindow) {
      message.textContent = currentLanguage === "ar"
        ? "اسمح بفتح النوافذ المنبثقة لإنشاء الشهادة."
        : "Allow pop-ups to create your certificate.";
      return;
    }

    const title = currentLanguage === "ar"
      ? "شهادة الوعي الرقمي"
      : "Digital Awareness Certificate";

    const description = currentLanguage === "ar"
      ? "نشهد بأن"
      : "This certifies that";

    const achievement = currentLanguage === "ar"
      ? "قد أتم رحلة التعلم في منصة AMANAK للتوعية بالأمان الرقمي."
      : "has completed the learning journey at AMANAK Digital Safety Platform.";

    certificateWindow.document.write(`
      <!DOCTYPE html>
      <html lang="${currentLanguage}" dir="${currentLanguage === "ar" ? "rtl" : "ltr"}">
      <head>
        <meta charset="UTF-8">
        <title>${title}</title>
        <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;900&display=swap" rel="stylesheet">
        <style>
          body {
            margin: 0;
            min-height: 100vh;
            display: grid;
            place-items: center;
            background: #030817;
            font-family: Cairo, sans-serif;
            color: white;
            padding: 20px;
          }
          .certificate {
            width: min(850px, 95%);
            padding: 55px 25px;
            text-align: center;
            border: 5px double #00dcff;
            border-radius: 25px;
            background: linear-gradient(145deg,#0a224e,#05112b);
            box-shadow: 0 0 35px rgba(0,220,255,.2);
          }
          h1 { color: #00dcff; font-size: 38px; }
          h2 { font-size: 32px; color: #e52de9; }
          p { font-size: 20px; line-height: 2; }
          .logo { font-size: 26px; font-weight: 900; color: #00dcff; }
          button {
            margin-top: 25px;
            padding: 12px 30px;
            border: 0;
            border-radius: 30px;
            background: linear-gradient(110deg,#00d9ff,#286cff,#e52de9);
            color: white;
            font-size: 17px;
            font-weight: bold;
          }
          @media print {
            button { display: none; }
            body { background: white; }
          }
        </style>
      </head>
      <body>
        <div class="certificate">
          <div class="logo">AMANAK</div>
          <h1>${title}</h1>
          <p>${description}</p>
          <h2>${safeName}</h2>
          <p>${achievement}</p>
          <p>© 2026 AMANAK</p>
          <button onclick="window.print()">
            ${currentLanguage === "ar" ? "طباعة الشهادة" : "Print certificate"}
          </button>
        </div>
      </body>
      </html>
    `);

    certificateWindow.document.close();

    message.textContent = currentLanguage === "ar"
      ? "تم إنشاء الشهادة بنجاح."
      : "Certificate created successfully.";
  });
}

/* INITIALIZE */

changeLanguage("ar");
updateAchievements();
updateChecklist();
renderPhishing();


/* AMANAK COMPETITION FEATURES */
const aiCheckButton = document.getElementById("checkAIData");
const aiDataType = document.getElementById("aiDataType");
const aiSafetyResult = document.getElementById("aiSafetyResult");

const aiSafetyAdvice = {
  general: {
    ar: "مناسب غالبًا: يمكنك طرح الأسئلة العامة وطلب شرح الدروس. تجنب إضافة تفاصيل شخصية غير ضرورية.",
    en: "Usually okay: Ask general questions or request lesson explanations. Avoid adding unnecessary personal details."
  },
  school: {
    ar: "انتبه: لا تجمع اسم المدرسة والجدول ومواعيدك أو أماكنك في رسالة واحدة. احذف التفاصيل التي تكشف روتينك أو مكانك.",
    en: "Be careful: Don't combine your school, timetable and routine or locations. Remove details that reveal where you are or when."
  },
  photo: {
    ar: "راجع الصورة أولًا: استأذن الأشخاص الظاهرين، وأخفِ الوجوه والبطاقات والشعارات وأي تفاصيل تكشف المكان قبل المشاركة.",
    en: "Review the photo first: Get permission from people shown and hide faces, IDs, logos and location clues before sharing."
  },
  location: {
    ar: "معلومة شديدة الخصوصية: لا تشارك عنوان المنزل أو موقعك المباشر. استخدم وصفًا عامًا لا يكشف مكانك.",
    en: "Highly private: Don't share your home address or live location. Use a general description that doesn't reveal where you are."
  },
  secret: {
    ar: "توقف! لا تشارك كلمات المرور أو رموز التحقق أو بيانات الدخول مع أي أداة أو شخص. هذه المعلومات تتيح الوصول إلى حسابك.",
    en: "Stop! Never share passwords, verification codes or login details with any tool or person. They can give access to your account."
  }
};

if (aiCheckButton && aiDataType && aiSafetyResult) {
  aiCheckButton.addEventListener("click", () => {
    const advice = aiSafetyAdvice[aiDataType.value];
    if (advice) aiSafetyResult.textContent = advice[currentLanguage] || advice.ar;
  });
}

const bullyingAdvice = {
  messages: {
    ar: "1) لا ترد بإهانة أو تدخل في جدال.\n2) احتفظ بلقطات شاشة توضح الرسائل والحساب والتاريخ.\n3) استخدم الحظر والإبلاغ داخل المنصة.\n4) تحدث مع شخص بالغ تثق به إذا استمر الأمر.",
    en: "1) Don't reply with insults or get drawn into an argument.\n2) Keep screenshots showing the messages, account and date.\n3) Block and report the account.\n4) Tell a trusted adult if it continues."
  },
  threat: {
    ar: "1) لا تدفع مالًا ولا ترسل معلومات أو صورًا إضافية.\n2) لا تحذف الرسائل؛ احتفظ بالأدلة بأمان.\n3) أوقف التواصل وأبلغ المنصة.\n4) أخبر شخصًا بالغًا موثوقًا فورًا، وإذا كان هناك خطر مباشر اطلب مساعدة الطوارئ المحلية.",
    en: "1) Don't pay or send more information or images.\n2) Don't delete the messages; preserve evidence safely.\n3) Stop engaging and report the account.\n4) Tell a trusted adult immediately; if there is immediate danger, contact local emergency services."
  },
  fake: {
    ar: "1) احتفظ برابط الحساب المزيف ولقطات شاشة له.\n2) أبلغ عن الحساب باعتباره انتحال شخصية.\n3) نبّه أصدقاءك من خلال حسابك الحقيقي دون نشر بيانات إضافية.\n4) راجع إعدادات الخصوصية وأمّن حسابك.",
    en: "1) Save the fake account link and screenshots.\n2) Report it for impersonation.\n3) Warn friends from your real account without sharing extra personal details.\n4) Review privacy settings and secure your account."
  }
};

document.querySelectorAll(".bullying-choice").forEach(button => {
  button.addEventListener("click", () => {
    const advice = bullyingAdvice[button.dataset.case];
    const output = document.getElementById("bullyingAdvice");
    if (!advice || !output) return;
    output.textContent = advice[currentLanguage] || advice.ar;
    document.querySelectorAll(".bullying-choice").forEach(item => item.classList.remove("correct"));
    button.classList.add("correct");
  });
});


/* AMANAK INNOVATION LOGIC — local-only learning tools */
(() => {
  const planButton=document.getElementById("buildSafetyPlan");
  const planOutput=document.getElementById("safetyPlanResult");
  const planAdvice={
    password:{ar:"استخدمي كلمة مرور طويلة وفريدة لكل حساب، وفعّلي المصادقة الثنائية. لا تدخلي كلمة مرورك الحقيقية في أدوات تجريبية.",en:"Use a long, unique password for each account and enable two-factor authentication. Never enter your real password into demo tools."},
    links:{ar:"افحصي اسم النطاق والمرسل، ولا تفتحي الروابط المختصرة أو العاجلة قبل التحقق من الجهة عبر موقعها الرسمي.",en:"Check the sender and domain. Avoid urgent or shortened links until you verify through the organisation's official website."},
    privacy:{ar:"راجعي من يستطيع رؤية منشوراتك وموقعك وقائمة أصدقائك، وأوقفي مشاركة الموقع غير الضرورية.",en:"Review who can see your posts, location and friends list, and turn off unnecessary location sharing."},
    ai:{ar:"لا تضعي في أدوات الذكاء الاصطناعي كلمات مرور أو رموز تحقق أو صورًا ووثائق خاصة أو معلومات تكشف موقعك.",en:"Never put passwords, verification codes, private photos, documents or location-revealing details into AI tools."},
    bullying:{ar:"لا تردي بإساءة. احتفظي بالأدلة، واستخدمي الحظر والإبلاغ، وأخبري شخصًا بالغًا موثوقًا إذا استمر الأمر أو وُجد تهديد.",en:"Do not retaliate. Preserve evidence, block and report, and tell a trusted adult if it continues or involves threats."}
  };
  if(planButton&&planOutput){planButton.addEventListener("click",()=>{
    const selected=[...document.querySelectorAll(".plan-check:checked")].map(input=>input.value);
    const en=document.documentElement.lang==="en";
    if(!selected.length){planOutput.textContent=en?"Choose at least one situation to build your plan.":"اختاري موقفًا واحدًا على الأقل لإنشاء خطتك.";planOutput.classList.add("show");return;}
    const heading=en?"Your recommended actions:":"خطوات الحماية المقترحة لكِ:";
    planOutput.textContent=heading+"\n"+selected.map((key,i)=>(i+1)+". "+planAdvice[key][en?"en":"ar"]).join("\n\n");
    planOutput.classList.add("show");
  });}
  const challenges=[
    {ar:"وصلك إشعار عاجل يطلب تحديث كلمة المرور عبر رابط مختصر.",en:"You receive an urgent alert asking you to update your password through a shortened link.",opts:[["أفتح الرابط فورًا","Open it immediately",false],["أدخل إلى الموقع الرسمي بنفسي للتحقق","Visit the official website myself to verify",true]],why:["الاستعجال والرابط المختصر علامتان تستدعيان التحقق. افتحي الموقع الرسمي بنفسك.","Urgency and shortened links are warning signs. Visit the official site yourself."]},
    {ar:"شخص يدّعي أنه من الدعم الفني ويطلب رمز التحقق لمساعدتك.",en:"Someone claiming to be support asks for your verification code to help you.",opts:[["أرسل الرمز لأنه من الدعم","Send the code because they are support",false],["أرفض مشاركة الرمز وأتواصل مع الدعم من التطبيق الرسمي","Never share the code; contact support through the official app",true]],why:["رموز التحقق سرية ولا يطلبها الدعم الحقيقي منك لمشاركتها.","Verification codes are private and should never be shared with someone claiming to be support."]},
    {ar:"تطبيق مجاني يطلب الوصول إلى جهات الاتصال والموقع دون سبب واضح.",en:"A free app requests contacts and location access without a clear reason.",opts:[["أوافق على كل الصلاحيات","Allow every permission",false],["أرفض الصلاحيات غير الضرورية وأراجع سياسة الخصوصية","Deny unnecessary permissions and review the privacy policy",true]],why:["امنحي التطبيق أقل قدر من الصلاحيات اللازمة فقط.","Grant only the minimum permissions the app genuinely needs."]}
  ];
  let index=0,answered=false,score=0;
  const question=document.getElementById("detectiveQuestion"),options=document.getElementById("detectiveOptions"),feedback=document.getElementById("detectiveFeedback"),counter=document.getElementById("detectiveCounter"),next=document.getElementById("nextDetective");
  function render(){if(!question||!options||!feedback||!next)return;const en=document.documentElement.lang==="en",item=challenges[index];answered=false;feedback.textContent="";next.disabled=true;counter.textContent=en?"Scenario "+(index+1)+" of "+challenges.length:"الموقف "+(index+1)+" من "+challenges.length;question.textContent=item[en?"en":"ar"];options.innerHTML="";item.opts.forEach((choice,i)=>{const b=document.createElement("button");b.type="button";b.className="choice-btn";b.textContent=choice[en?1:0];b.addEventListener("click",()=>{if(answered)return;answered=true;[...options.children].forEach(x=>x.disabled=true);if(choice[2]){score++;b.classList.add("correct");}else{b.classList.add("wrong");const correct=[...options.children][item.opts.findIndex(x=>x[2])];if(correct)correct.classList.add("correct");}feedback.textContent=item.why[en?1:0];next.disabled=false;next.textContent=index===challenges.length-1?(en?"See result":"عرض النتيجة"):(en?"Next scenario":"الموقف التالي");});options.appendChild(b);});}
  if(next){next.addEventListener("click",()=>{if(!answered)return;if(index<challenges.length-1){index++;render();}else{const en=document.documentElement.lang==="en";question.textContent=en?"Challenge complete":"انتهى التحدي";options.innerHTML="";counter.textContent=en?"Your score":"نتيجتك";feedback.textContent=en?("You answered "+score+" out of "+challenges.length+" correctly. Review the explanations and try again."):"أجبتِ إجابة صحيحة عن "+score+" من "+challenges.length+". راجعي التفسيرات وحاولي مرة أخرى.";next.disabled=false;next.textContent=en?"Try again":"إعادة التحدي";next.onclick=()=>{index=0;score=0;next.onclick=null;next.textContent=en?"Next scenario":"الموقف التالي";render();};}});render();}
  // Persist learning progress only on this device; never store passwords or names.
  try{const saved=JSON.parse(localStorage.getItem("amanak-progress-v1")||"null");if(saved&&typeof saved==="object"){totalPoints=Number.isFinite(saved.points)?saved.points:totalPoints;completedQuizzes=Number.isFinite(saved.quizzes)?saved.quizzes:completedQuizzes;earnedBadges=Array.isArray(saved.badges)?saved.badges.filter(x=>["safe","expert","champion"].includes(x)):earnedBadges;document.querySelectorAll(".badge-item").forEach((item,i)=>{if(earnedBadges.includes(["safe","expert","champion"][i]))item.classList.remove("locked");});updateAchievements();}}catch(e){}
  const originalUpdate=updateAchievements;
  updateAchievements=function(){originalUpdate();try{localStorage.setItem("amanak-progress-v1",JSON.stringify({points:totalPoints,quizzes:completedQuizzes,badges:earnedBadges}));}catch(e){}};
  updateAchievements();
})();
