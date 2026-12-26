/* =====================================
   AMANAK - MAIN JAVASCRIPT
===================================== */

/* ---------- ELEMENTS ---------- */

const langBtn = document.getElementById("langBtn");
const passwordInput = document.getElementById("passwordInput");
const strengthBar = document.getElementById("strengthBar");
const passwordResult = document.getElementById("passwordResult");
const togglePassword = document.getElementById("togglePassword");

let currentLanguage = "ar";
let totalPoints = 0;
let completedQuizzes = 0;
let earnedBadges = new Set();

/* ---------- TOAST ---------- */

function showToast(message) {
  const toast = document.getElementById("toast");

  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}

/* ---------- LANGUAGE ---------- */

function changeLanguage(language) {
  currentLanguage = language;

  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.body.dir = language === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-ar][data-en]").forEach(element => {
    element.textContent = element.getAttribute(
      language === "ar" ? "data-ar" : "data-en"
    );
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

  updatePasswordMessage();
  updateQuizLanguage();
  updatePhishingLanguage();
  updateScenarioLanguage();
}

if (langBtn) {
  langBtn.addEventListener("click", () => {
    changeLanguage(currentLanguage === "ar" ? "en" : "ar");
  });
}

/* ---------- NAVBAR MENU ---------- */

const menuButton = document.getElementById("menuBtn");
const mainNav = document.getElementById("mainNav");

if (menuButton && mainNav) {

  menuButton.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("show");

    menuButton.setAttribute("aria-expanded", String(isOpen));

    menuButton.innerHTML = isOpen
      ? '<i class="bi bi-x-lg"></i>'
      : '<i class="bi bi-list"></i>';
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("show");

      menuButton.setAttribute("aria-expanded", "false");

      menuButton.innerHTML = '<i class="bi bi-list"></i>';
    });
  });

}

/* ---------- SCROLL PROGRESS ---------- */

window.addEventListener("scroll", () => {
  const progressElement = document.getElementById("scrollProgress");

  if (!progressElement) return;

  const scrollable =
    document.documentElement.scrollHeight - window.innerHeight;

  const progress = scrollable > 0
    ? (window.scrollY / scrollable) * 100
    : 0;

  progressElement.style.width = progress + "%";
});

/* ---------- PASSWORD CHECKER ---------- */

let passwordStrength = 0;

function checkPasswordStrength(password) {
  let score = 0;

  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  return Math.min(score, 6);
}

function updatePasswordMessage() {
  if (!passwordInput || !strengthBar || !passwordResult) return;

  const password = passwordInput.value;

  if (!password) {
    strengthBar.style.width = "0%";

    passwordResult.textContent = currentLanguage === "ar"
      ? "أدخل كلمة مرور لتقييمها"
      : "Enter a password to evaluate it";

    passwordResult.style.color = "var(--muted)";
    return;
  }

  passwordStrength = checkPasswordStrength(password);

  const percentage = (passwordStrength / 6) * 100;

  strengthBar.style.width = percentage + "%";

  let message;
  let color;

  if (passwordStrength <= 2) {
    message = currentLanguage === "ar"
      ? "ضعيفة - حاول إضافة أحرف وأرقام ورموز"
      : "Weak - Add letters, numbers and symbols";

    color = "#ff667e";

  } else if (passwordStrength <= 4) {
    message = currentLanguage === "ar"
      ? "متوسطة - يمكن تحسينها أكثر"
      : "Medium - It can be improved";

    color = "#ffc66d";

  } else {
    message = currentLanguage === "ar"
      ? "قوية نسبيًا - أحسنت!"
      : "Relatively strong - Great job!";

    color = "#39ce91";
  }

  passwordResult.textContent = message;
  passwordResult.style.color = color;
  strengthBar.style.background = color;
}

if (passwordInput) {
  passwordInput.addEventListener("input", updatePasswordMessage);
}

if (togglePassword && passwordInput) {
  togglePassword.addEventListener("click", () => {
    const showing = passwordInput.type === "text";

    passwordInput.type = showing ? "password" : "text";

    togglePassword.innerHTML = showing
      ? '<i class="bi bi-eye"></i>'
      : '<i class="bi bi-eye-slash"></i>';
  });
}

/* ---------- SAFETY CHECKLIST ---------- */

const safetyChecks = document.querySelectorAll(".safety-check");

function updateChecklist() {
  const checked = document.querySelectorAll(
    ".safety-check:checked"
  ).length;

  const percentage = safetyChecks.length
    ? Math.round((checked / safetyChecks.length) * 100)
    : 0;

  const checkPercent = document.getElementById("checkPercent");
  const checkBar = document.getElementById("checkBar");

  if (checkPercent) {
    checkPercent.textContent = percentage + "%";
  }

  if (checkBar) {
    checkBar.style.width = percentage + "%";
  }
}

safetyChecks.forEach(check => {
  check.addEventListener("change", updateChecklist);
});

/* ---------- ACHIEVEMENTS ---------- */

function addPoints(points) {
  totalPoints += points;

  const totalPointsElement = document.getElementById("totalPoints");

  if (totalPointsElement) {
    totalPointsElement.textContent = totalPoints;
  }

  updateBadges();
}

function unlockBadge(name) {
  if (earnedBadges.has(name)) return;

  earnedBadges.add(name);

  const badgeCount = document.getElementById("badgeCount");

  if (badgeCount) {
    badgeCount.textContent = earnedBadges.size;
  }

  const badgeNames = {
    safe: currentLanguage === "ar" ? "بداية آمنة" : "Safe Start",
    expert: currentLanguage === "ar" ? "خبير الوعي" : "Awareness Expert",
    champion: currentLanguage === "ar" ? "بطل الأمان" : "Safety Champion"
  };

  const badgeElement = document.querySelector(
    `.badge-item[data-badge="${name}"]`
  );

  if (badgeElement) {
    badgeElement.classList.remove("locked");
  }

  showToast(
    currentLanguage === "ar"
      ? "تم فتح إنجاز جديد: " + badgeNames[name]
      : "New achievement unlocked: " + badgeNames[name]
  );
}

function updateBadges() {
  if (totalPoints >= 10) unlockBadge("safe");
  if (totalPoints >= 30) unlockBadge("expert");
  if (totalPoints >= 60) unlockBadge("champion");
}

/* ---------- PHISHING SIMULATOR ---------- */

const phishingScenarios = [
  {
    title: {
      ar: "مبروك! ربحت جائزة قيمة!",
      en: "Congratulations! You won a valuable prize!"
    },

    text: {
      ar: "اضغط على الرابط وأدخل بياناتك لاستلام جائزتك فورًا.",
      en: "Click the link and enter your details to claim your prize."
    },

    options: [
      {
        ar: "أضغط على الرابط بسرعة",
        en: "Click the link immediately",
        correct: false,
        feedback: {
          ar: "لا تضغط على رابط مجهول ولا تشارك بياناتك.",
          en: "Do not click unknown links or share your information."
        }
      },

      {
        ar: "أتجاهل الرابط وأتحقق من المصدر",
        en: "Ignore the link and verify the source",
        correct: true,
        feedback: {
          ar: "إجابة صحيحة! الوعود بالجوائز مقابل بياناتك قد تكون محاولة تصيد.",
          en: "Correct! Prize offers asking for personal data may be phishing."
        }
      }
    ]
  },

  {
    title: {
      ar: "رسالة تطلب كلمة مرور حسابك!",
      en: "A message asks for your account password!"
    },

    text: {
      ar: "شخص يدعي أنه من الدعم الفني ويطلب كلمة مرورك.",
      en: "Someone claiming to be technical support asks for your password."
    },

    options: [
      {
        ar: "أرسل كلمة المرور",
        en: "Send the password",
        correct: false,
        feedback: {
          ar: "لا تشارك كلمة مرورك مع أي شخص.",
          en: "Never share your password with anyone."
        }
      },

      {
        ar: "أرفض وأتواصل مع الدعم الرسمي",
        en: "Refuse and contact official support",
        correct: true,
        feedback: {
          ar: "ممتاز! لا ينبغي مشاركة كلمات المرور.",
          en: "Excellent! Passwords should never be shared."
        }
      }
    ]
  },

  {
    title: {
      ar: "رابط غريب لتحديث بياناتك البنكية!",
      en: "A strange link asks you to update your bank details!"
    },

    text: {
      ar: "وصلتك رسالة عاجلة تطلب بياناتك البنكية من خلال رابط.",
      en: "You receive an urgent message asking for bank details through a link."
    },

    options: [
      {
        ar: "أدخل بياناتي فورًا",
        en: "Enter my details immediately",
        correct: false,
        feedback: {
          ar: "لا تدخل بياناتك البنكية في روابط الرسائل.",
          en: "Do not enter banking details through message links."
        }
      },

      {
        ar: "أتواصل مع البنك من قنواته الرسمية",
        en: "Contact the bank through official channels",
        correct: true,
        feedback: {
          ar: "صحيح! تحقق من البنك عبر تطبيقه أو رقمه الرسمي.",
          en: "Correct! Verify through the bank's official app or number."
        }
      }
    ]
  }
];

let phishingIndex = 0;
let phishingAnswered = false;

function updatePhishingLanguage() {
  renderPhishing();
}

function renderPhishing() {
  const scenario = phishingScenarios[phishingIndex];

  const title = document.getElementById("phishingTitle");
  const text = document.getElementById("phishingText");
  const optionsContainer = document.getElementById("phishingOptions");
  const feedback = document.getElementById("phishingFeedback");

  if (!title || !text || !optionsContainer || !feedback) return;

  title.textContent = scenario.title[currentLanguage];
  text.textContent = scenario.text[currentLanguage];

  optionsContainer.innerHTML = "";

  scenario.options.forEach(option => {
    const col = document.createElement("div");
    col.className = "col-md-6";

    const button = document.createElement("button");

    button.className = "choice-btn w-100";
    button.textContent = option[currentLanguage];
    button.disabled = phishingAnswered;

    button.addEventListener("click", () => {
      if (phishingAnswered) return;

      phishingAnswered = true;

      button.classList.add(
        option.correct ? "correct" : "wrong"
      );

      optionsContainer.querySelectorAll("button").forEach(btn => {
        btn.disabled = true;
      });

      feedback.textContent = option.feedback[currentLanguage];

      if (option.correct) {
        addPoints(5);
      }
    });

    col.appendChild(button);
    optionsContainer.appendChild(col);
  });

  feedback.textContent = "";
}

const nextPhishingButton = document.getElementById("nextPhishing");

if (nextPhishingButton) {
  nextPhishingButton.addEventListener("click", () => {
    phishingIndex = (phishingIndex + 1) % phishingScenarios.length;
    phishingAnswered = false;
    renderPhishing();
  });
}

/* ---------- QUIZ ---------- */

const questions = [
  {
    ar: "ما الهدف الأساسي من كلمة المرور القوية؟",
    en: "What is the main purpose of a strong password?",

    options: [
      {
        ar: "تسهيل مشاركة الحساب",
        en: "Make sharing the account easier"
      },
      {
        ar: "حماية الحساب من الوصول غير المصرح به",
        en: "Protect the account from unauthorized access"
      },
      {
        ar: "جعل الحساب عامًا",
        en: "Make the account public"
      }
    ],

    correct: 1,

    explanation: {
      ar: "كلمة المرور القوية تساعد على منع الآخرين من الدخول إلى حسابك.",
      en: "A strong password helps prevent others from accessing your account."
    }
  },

  {
    ar: "ماذا تفعل عند استلام رابط من مصدر مجهول؟",
    en: "What should you do when you receive a link from an unknown source?",

    options: [
      {
        ar: "أفتحه مباشرة",
        en: "Open it immediately"
      },
      {
        ar: "أرسله لأصدقائي",
        en: "Forward it to friends"
      },
      {
        ar: "أتحقق منه قبل فتحه",
        en: "Verify it before opening"
      }
    ],

    correct: 2,

    explanation: {
      ar: "يجب التحقق من الروابط قبل فتحها لتجنب التصيد والروابط الضارة.",
      en: "Verify links before opening them to avoid phishing and malicious links."
    }
  },

  {
    ar: "ما المقصود بالمصادقة الثنائية؟",
    en: "What is two-factor authentication?",

    options: [
      {
        ar: "طبقة حماية إضافية للحساب",
        en: "An extra layer of account security"
      },
      {
        ar: "مشاركة كلمة المرور",
        en: "Sharing a password"
      },
      {
        ar: "إلغاء حماية الحساب",
        en: "Removing account security"
      }
    ],

    correct: 0,

    explanation: {
      ar: "المصادقة الثنائية تضيف خطوة تحقق أخرى عند تسجيل الدخول.",
      en: "Two-factor authentication adds another verification step when signing in."
    }
  },

  {
    ar: "ما التصرف الصحيح عند التعرض للتنمر الإلكتروني؟",
    en: "What is the right response to cyberbullying?",

    options: [
      {
        ar: "الرد بالإساءة",
        en: "Respond with abuse"
      },
      {
        ar: "الاحتفاظ بالدليل والإبلاغ وطلب المساعدة",
        en: "Keep evidence, report, and seek help"
      },
      {
        ar: "مشاركة المشكلة مع الجميع",
        en: "Share the problem with everyone"
      }
    ],

    correct: 1,

    explanation: {
      ar: "احتفظ بالأدلة وأبلغ المنصة واطلب المساعدة من شخص موثوق.",
      en: "Keep evidence, report it, and seek help from someone you trust."
    }
  },

  {
    ar: "لماذا يجب تحديث التطبيقات باستمرار؟",
    en: "Why should applications be updated regularly?",

    options: [
      {
        ar: "لإصلاح الثغرات وتحسين الحماية",
        en: "To fix vulnerabilities and improve security"
      },
      {
        ar: "لإبطاء الجهاز",
        en: "To slow down the device"
      },
      {
        ar: "لمشاركة البيانات",
        en: "To share data"
      }
    ],

    correct: 0,

    explanation: {
      ar: "التحديثات قد تتضمن إصلاحات أمنية مهمة.",
      en: "Updates may include important security fixes."
    }
  }
];

let questionIndex = 0;
let quizScore = 0;
let answerSelected = false;

const quizStart = document.getElementById("quizStart");
const quizArea = document.getElementById("quizArea");
const quizResult = document.getElementById("quizResult");

function updateQuizLanguage() {
  if (
    quizArea &&
    !quizArea.classList.contains("d-none") &&
    !answerSelected
  ) {
    renderQuestion();
  }
}

function startQuiz() {
  questionIndex = 0;
  quizScore = 0;
  answerSelected = false;

  document.getElementById("quizScore").textContent = "0";

  quizStart.classList.add("d-none");
  quizResult.classList.add("d-none");
  quizArea.classList.remove("d-none");

  renderQuestion();
}

function renderQuestion() {
  const question = questions[questionIndex];

  document.getElementById("quizCounter").textContent =
    currentLanguage === "ar"
      ? `السؤال ${questionIndex + 1} من ${questions.length}`
      : `Question ${questionIndex + 1} of ${questions.length}`;

  document.getElementById("quizQuestion").textContent =
    question[currentLanguage];

  document.getElementById("quizProgressBar").style.width =
    ((questionIndex + 1) / questions.length) * 100 + "%";

  document.getElementById("quizFeedback").textContent = "";

  const optionsContainer = document.getElementById("quizOptions");

  optionsContainer.innerHTML = "";
  answerSelected = false;

  question.options.forEach((option, index) => {
    const button = document.createElement("button");

    button.className = "choice-btn";
    button.textContent = option[currentLanguage];

    button.addEventListener("click", () => {
      selectAnswer(index, button);
    });

    optionsContainer.appendChild(button);
  });

  const nextButton = document.getElementById("nextQuestion");

  nextButton.disabled = true;

  nextButton.textContent =
    questionIndex === questions.length - 1
      ? (currentLanguage === "ar" ? "عرض النتيجة" : "Show Result")
      : (currentLanguage === "ar" ? "السؤال التالي ←" : "Next Question →");
}

function selectAnswer(selectedIndex, selectedButton) {
  if (answerSelected) return;

  answerSelected = true;

  const question = questions[questionIndex];

  const buttons = document.querySelectorAll("#quizOptions button");

  const isCorrect = selectedIndex === question.correct;

  buttons.forEach((button, index) => {
    button.disabled = true;

    if (index === question.correct) {
      button.classList.add("correct");
    }
  });

  if (isCorrect) {
    quizScore++;

    document.getElementById("quizScore").textContent = quizScore;

    document.getElementById("quizFeedback").textContent =
      currentLanguage === "ar"
        ? "إجابة صحيحة! أحسنت. " + question.explanation.ar
        : "Correct! Well done. " + question.explanation.en;

    addPoints(10);

  } else {
    selectedButton.classList.add("wrong");

    document.getElementById("quizFeedback").textContent =
      currentLanguage === "ar"
        ? "إجابة غير صحيحة. " + question.explanation.ar
        : "Incorrect. " + question.explanation.en;
  }

  document.getElementById("nextQuestion").disabled = false;
}

function showResult() {
  quizArea.classList.add("d-none");
  quizResult.classList.remove("d-none");

  document.getElementById("finalScore").textContent = quizScore;

  const message = quizScore >= 4
    ? (
      currentLanguage === "ar"
        ? "ممتاز! لديك وعي جيد بالأمان الرقمي."
        : "Excellent! You have good digital safety awareness."
    )
    : (
      currentLanguage === "ar"
        ? "أحسنت المحاولة! استمر في التعلم لتحسين مستواك."
        : "Good effort! Keep learning to improve your knowledge."
    );

  document.getElementById("resultMessage").textContent = message;

  completedQuizzes++;

  document.getElementById("completedQuizzes").textContent =
    completedQuizzes;

  if (quizScore === questions.length) {
    addPoints(20);
  }

  unlockBadge("safe");
}

document.getElementById("startQuiz").addEventListener("click", startQuiz);

document.getElementById("nextQuestion").addEventListener("click", () => {
  if (!answerSelected) return;

  if (questionIndex < questions.length - 1) {
    questionIndex++;
    renderQuestion();
  } else {
    showResult();
  }
});

document.getElementById("restartQuiz").addEventListener("click", startQuiz);

/* ---------- SCENARIO ---------- */

const scenarioButtons = document.querySelectorAll(
  "#scenarioOptions button"
);

function updateScenarioLanguage() {
  const feedback = document.getElementById("scenarioFeedback");

  if (feedback) {
    feedback.textContent = "";
  }

  scenarioButtons.forEach(button => {
    button.disabled = false;
    button.classList.remove("correct", "wrong");
  });
}

scenarioButtons.forEach(button => {
  button.addEventListener("click", () => {

    scenarioButtons.forEach(item => {
      item.disabled = true;
    });

    const correct = button.dataset.correct === "true";

    button.classList.add(correct ? "correct" : "wrong");

    document.getElementById("scenarioFeedback").textContent =
      currentLanguage === "ar"
        ? button.dataset.feedback
        : button.dataset.feedbackEn || (
          correct
            ? "Correct! Avoid suspicious links and verify the official website."
            : "Do not share personal information or use unknown links."
        );

    if (correct) {
      addPoints(5);
    }
  });
});

/* ---------- CERTIFICATE ---------- */

document.getElementById("certificateBtn").addEventListener("click", () => {

  const name = document.getElementById("studentName").value.trim();

  const message = document.getElementById("certificateMessage");

  if (!name) {
    message.textContent = currentLanguage === "ar"
      ? "من فضلك اكتب اسمك أولًا."
      : "Please enter your name first.";

    return;
  }

  const certificateTitle = currentLanguage === "ar"
    ? "شهادة إتمام الوعي الرقمي"
    : "Digital Awareness Completion Certificate";

  const certificateText = currentLanguage === "ar"
    ? "تشهد منصة AMANAK بأن"
    : "AMANAK certifies that";

  const certificateDescription = currentLanguage === "ar"
    ? "قد أتم رحلة التعلم التوعوية في أساسيات الأمان الرقمي."
    : "has completed the digital safety awareness learning journey.";

  const printWindow = window.open("", "_blank");

  if (!printWindow) {
    message.textContent = currentLanguage === "ar"
      ? "اسمح بفتح النوافذ المنبثقة لإنشاء الشهادة."
      : "Allow pop-ups to create the certificate.";

    return;
  }

  printWindow.document.write(`
    <!DOCTYPE html>
    <html lang="${currentLanguage}" dir="${currentLanguage === "ar" ? "rtl" : "ltr"}">

    <head>
      <meta charset="UTF-8">
      <title>${certificateTitle}</title>

      <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;900&display=swap" rel="stylesheet">

      <style>
        body {
          font-family: Cairo, sans-serif;
          background: #f3f5fa;
          display: grid;
          place-items: center;
          min-height: 100vh;
          margin: 0;
        }

        .certificate {
          width: 80%;
          max-width: 850px;
          background: white;
          padding: 55px 35px;
          text-align: center;
          border: 10px double #6554c0;
          color: #17213c;
        }

        h1 {
          color: #6554c0;
          font-size: 34px;
        }

        h2 {
          font-size: 30px;
          margin: 30px 0;
        }

        p {
          font-size: 18px;
          line-height: 2;
        }

        .brand {
          font-size: 24px;
          font-weight: 900;
          color: #6554c0;
        }

        .date {
          margin-top: 45px;
          font-size: 14px;
        }

        @media print {
          body {
            background: white;
          }
        }
      </style>
    </head>

    <body>

      <div class="certificate">

        <div class="brand">AMANAK</div>

        <h1>${certificateTitle}</h1>

        <p>${certificateText}</p>

        <h2>${escapeHTML(name)}</h2>

        <p>${certificateDescription}</p>

        <div class="date">${new Date().toLocaleDateString()}</div>

      </div>

      <script>
        window.onload = function() {
          window.print();
        };
      <\/script>

    </body>
    </html>
  `);

  printWindow.document.close();

  message.textContent = currentLanguage === "ar"
    ? "تم تجهيز الشهادة للطباعة."
    : "Your certificate is ready to print.";

  addPoints(5);
});

/* ---------- SECURITY HELPER ---------- */

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, character => {

    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };

    return entities[character];
  });
}

/* ---------- INITIALIZE ---------- */

document.querySelectorAll(".badge-item").forEach((badge, index) => {

  const names = ["safe", "expert", "champion"];

  badge.dataset.badge = names[index];

});

changeLanguage("ar");

updateChecklist();

renderPhishing();
