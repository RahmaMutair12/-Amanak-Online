/* =====================================
   AMANAK - MAIN JAVASCRIPT
===================================== */

let totalPoints = 0;
let completedQuizzes = 0;
let earnedBadges = [];

const STORAGE_KEY = "amanak_progress_v2";

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved) {
      totalPoints = Number(saved.totalPoints) || 0;
      completedQuizzes = Number(saved.completedQuizzes) || 0;
      earnedBadges = Array.isArray(saved.earnedBadges) ? saved.earnedBadges : [];
    }
  } catch (error) {
    console.warn("تعذر تحميل التقدم المحفوظ.");
  }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      totalPoints,
      completedQuizzes,
      earnedBadges
    }));
  } catch (error) {
    showToast("تعذر حفظ التقدم على هذا الجهاز.");
  }
}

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

/* NAVIGATION */

const menuBtn = document.getElementById("menuBtn");
const mainNav = document.getElementById("mainNav");

if (menuBtn && mainNav) {
  menuBtn.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("show");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.innerHTML = isOpen
      ? '<i class="bi bi-x-lg"></i>'
      : '<i class="bi bi-list"></i>';
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("show");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.innerHTML = '<i class="bi bi-list"></i>';
    });
  });
}

/* SCROLL PROGRESS */

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const pageHeight = document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

  const progress = pageHeight > 0 ? (scrollTop / pageHeight) * 100 : 0;
  const bar = document.getElementById("scrollProgress");

  if (bar) bar.style.width = progress + "%";
});

/* ACHIEVEMENTS */

function updateAchievements() {
  document.getElementById("totalPoints").textContent = totalPoints;
  document.getElementById("completedQuizzes").textContent = completedQuizzes;
  document.getElementById("badgeCount").textContent = earnedBadges.length;
  saveProgress();
}

function unlockBadge(type) {
  if (earnedBadges.includes(type)) return;

  earnedBadges.push(type);

  const badgeIndex = { safe: 0, expert: 1, champion: 2 }[type];
  const badgeItems = document.querySelectorAll(".badge-item");

  if (badgeItems[badgeIndex]) {
    badgeItems[badgeIndex].classList.remove("locked");
  }

  updateAchievements();

  const names = {
    safe: "بداية آمنة",
    expert: "خبير الوعي",
    champion: "بطل الأمان"
  };

  showToast("مبروك! حصلت على إنجاز: " + names[type]);
}

function restoreBadges() {
  const badgeIndex = { safe: 0, expert: 1, champion: 2 };
  const items = document.querySelectorAll(".badge-item");

  earnedBadges.forEach(type => {
    const index = badgeIndex[type];
    if (items[index]) items[index].classList.remove("locked");
  });
}

/* PASSWORD CHECKER */

const passwordInput = document.getElementById("passwordInput");
const strengthBar = document.getElementById("strengthBar");
const passwordResult = document.getElementById("passwordResult");
const togglePassword = document.getElementById("togglePassword");

function updatePasswordStrength() {
  if (!passwordInput || !strengthBar || !passwordResult) return;

  const password = passwordInput.value;

  if (!password) {
    strengthBar.style.width = "0%";
    passwordResult.textContent = "أدخل كلمة مرور تجريبية لتقييمها";
    return;
  }

  let score = 0;

  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  strengthBar.style.width = (score / 6 * 100) + "%";

  passwordResult.textContent = score <= 2
    ? "كلمة المرور ضعيفة"
    : score <= 4
      ? "كلمة المرور متوسطة"
      : "كلمة المرور قوية";
}

if (passwordInput) {
  passwordInput.addEventListener("input", updatePasswordStrength);
}

if (togglePassword && passwordInput) {
  togglePassword.addEventListener("click", () => {
    const show = passwordInput.type === "password";
    passwordInput.type = show ? "text" : "password";

    togglePassword.innerHTML = show
      ? '<i class="bi bi-eye-slash"></i>'
      : '<i class="bi bi-eye"></i>';
  });
}

/* SAFETY CHECKLIST */

const safetyChecks = document.querySelectorAll(".safety-check");

function updateChecklist() {
  const checked = document.querySelectorAll(".safety-check:checked").length;
  const percentage = safetyChecks.length
    ? Math.round(checked / safetyChecks.length * 100)
    : 0;

  document.getElementById("checkPercent").textContent = percentage + "%";
  document.getElementById("checkBar").style.width = percentage + "%";

  if (percentage === 100) {
    unlockBadge("safe");
  }
}

safetyChecks.forEach(check => {
  check.addEventListener("change", updateChecklist);
});

/* PRIVACY CENTER */

const privacyChecks = document.querySelectorAll(".privacy-check");

function updatePrivacy() {
  const checked = document.querySelectorAll(".privacy-check:checked").length;
  const percentage = privacyChecks.length
    ? Math.round(checked / privacyChecks.length * 100)
    : 0;

  document.getElementById("privacyPercent").textContent = percentage + "%";
  document.getElementById("privacyBar").style.width = percentage + "%";

  document.getElementById("privacyMessage").textContent =
    percentage === 100
      ? "رائع! أكملت مراجعة عناصر الخصوصية."
      : "أكملت " + checked + " من " + privacyChecks.length + " عناصر.";
}

privacyChecks.forEach(check => {
  check.addEventListener("change", updatePrivacy);
});

/* MESSAGE ANALYZER - BASIC LOCAL INDICATORS
   This is NOT a real AI model.
*/

const suspiciousPatterns = [
  { pattern: /ربحت|جائزة|مبروك|فزت|هدية/i, reason: "وعد بجائزة أو مكافأة غير متوقعة." },
  { pattern: /كلمة المرور|بياناتك|بيانات الحساب|رمز التحقق|OTP/i, reason: "طلب معلومات حساسة أو رمز تحقق." },
  { pattern: /بسرعة|فوراً|حالاً|خلال دقائق|عاجل/i, reason: "استخدام الاستعجال للضغط عليك." },
  { pattern: /اضغط هنا|سجل الدخول|تأكيد الحساب|تحديث بيانات/i, reason: "محاولة دفعك للضغط أو تسجيل الدخول." },
  { pattern: /هدد|سنغلق حسابك|سيتم إيقاف/i, reason: "تهديد بإغلاق الحساب أو إيقافه." }
];

const analyzeButton = document.getElementById("analyzeMessage");

if (analyzeButton) {
  analyzeButton.addEventListener("click", () => {
    const message = document.getElementById("messageAnalyzer").value.trim();
    const result = document.getElementById("analysisResult");

    result.className = "analysis-result";

    if (message.length < 5) {
      result.textContent = "اكتب نصًا أطول حتى نتمكن من فحصه.";
      return;
    }

    const found = suspiciousPatterns.filter(item => item.pattern.test(message));

    if (found.length) {
      result.classList.add("warning");
      result.textContent =
        "تم العثور على مؤشرات تستحق الانتباه:\n\n" +
        found.map((item, index) => (index + 1) + ". " + item.reason).join("\n") +
        "\n\nنصيحة: لا تضغط على الروابط، ولا تشارك بياناتك، وتحقق من المصدر الرسمي.";
    } else {
      result.classList.add("safe");
      result.textContent =
        "لم نعثر على المؤشرات المحددة في هذا الفحص الأولي.\n" +
        "هذا لا يعني أن الرسالة آمنة بالضرورة. تحقق من هوية المرسل والروابط قبل التفاعل.";
    }
  });
}

/* PHISHING SIMULATOR */

const phishingScenarios = [
  {
    title: "مبروك! ربحت جائزة قيمة!",
    text: "اضغط على الرابط وأدخل بياناتك لاستلام جائزتك فورًا.",
    options: ["أدخل بياناتي فورًا", "أتحقق من مصدر الرسالة أولًا"],
    correct: 1,
    feedback: "أحسنت! الجوائز المفاجئة قد تكون وسيلة للتصيد."
  },
  {
    title: "رسالة تطلب تحديث بيانات حسابك",
    text: "تطلب منك الرسالة الضغط على رابط لتأكيد بياناتك.",
    options: ["أضغط على الرابط", "أفتح الموقع الرسمي بنفسي"],
    correct: 1,
    feedback: "صحيح! استخدم الموقع الرسمي بدل الروابط المجهولة."
  },
  {
    title: "شخص مجهول يطلب رمز التحقق",
    text: "يخبرك أنه يحتاج الرمز لمساعدتك في حل مشكلة.",
    options: ["أرسل له الرمز", "لا أشارك الرمز مع أي شخص"],
    correct: 1,
    feedback: "ممتاز! رمز التحقق خاص بك ولا يجب مشاركته."
  }
];

let phishingIndex = 0;
let phishingAnswered = false;

function renderPhishing() {
  const scenario = phishingScenarios[phishingIndex];
  const title = document.getElementById("phishingTitle");
  const text = document.getElementById("phishingText");
  const options = document.getElementById("phishingOptions");
  const feedback = document.getElementById("phishingFeedback");

  title.textContent = scenario.title;
  text.textContent = scenario.text;
  feedback.textContent = "";
  options.innerHTML = "";
  phishingAnswered = false;

  scenario.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "choice-btn";
    button.textContent = option;

    button.addEventListener("click", () => {
      if (phishingAnswered) return;

      phishingAnswered = true;

      options.querySelectorAll("button").forEach(btn => {
        btn.disabled = true;
      });

      if (index === scenario.correct) {
        button.classList.add("correct");
        feedback.textContent = scenario.feedback;
        totalPoints += 10;
        unlockBadge("expert");
      } else {
        button.classList.add("wrong");
        options.children[scenario.correct].classList.add("correct");
        feedback.textContent = "إجابة غير صحيحة. انتبه لعلامات التصيد.";
      }

      updateAchievements();
    });

    options.appendChild(button);
  });
}

document.getElementById("nextPhishing").addEventListener("click", () => {
  phishingIndex = (phishingIndex + 1) % phishingScenarios.length;
  renderPhishing();
});

/* BULLYING SCENARIO */

document.querySelectorAll("#bullyingOptions .choice-btn").forEach(button => {
  button.addEventListener("click", () => {
    const all = document.querySelectorAll("#bullyingOptions .choice-btn");
    all.forEach(btn => btn.disabled = true);

    const feedback = document.getElementById("bullyingFeedback");

    if (button.dataset.correct === "true") {
      button.classList.add("correct");
      feedback.textContent = "إجابة صحيحة! احتفظ بالأدلة، واحظر الحساب، وأبلغ عنه، واطلب المساعدة.";
      totalPoints += 10;
      unlockBadge("safe");
    } else {
      button.classList.add("wrong");
      feedback.textContent = "هذا التصرف قد يزيد المشكلة. اختر الحظر والإبلاغ واطلب المساعدة.";
    }

    updateAchievements();
  });
});

/* KIDS GAME */

document.querySelectorAll("[data-kid]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-kid]").forEach(btn => btn.disabled = true);

    const feedback = document.getElementById("kidsFeedback");

    if (button.dataset.kid === "right") {
      button.classList.add("correct");
      feedback.textContent = "أحسنت! لا تشارك معلوماتك مع الغرباء، واطلب مساعدة شخص بالغ تثق به.";
      totalPoints += 10;
      updateAchievements();
    } else {
      button.classList.add("wrong");
      feedback.textContent = "حافظ على معلوماتك الشخصية ولا ترسلها للغرباء.";
    }
  });
});

/* QUIZ */

const quizQuestions = [
  {
    question: "ما أفضل طريقة لحماية حسابك؟",
    options: ["استخدام كلمة مرور قوية", "مشاركة كلمة المرور", "استخدام كلمة واحدة للجميع"],
    correct: 0,
    level: "مبتدئ"
  },
  {
    question: "ماذا تفعل عند وصول رابط مجهول؟",
    options: ["أفتحه فورًا", "أتحقق من مصدره", "أرسل بياناتي"],
    correct: 1,
    level: "مبتدئ"
  },
  {
    question: "ما المقصود بالمصادقة الثنائية؟",
    options: ["خطوتان للتحقق من الهوية", "كلمة مرور قصيرة", "إلغاء حماية الحساب"],
    correct: 0,
    level: "متوسط"
  },
  {
    question: "هل يجب مشاركة رمز التحقق مع شخص يدعي أنه من الدعم؟",
    options: ["نعم", "فقط إذا كان مستعجلًا", "لا، يجب الحفاظ عليه سرًا"],
    correct: 2,
    level: "متوسط"
  },
  {
    question: "ما التصرف الصحيح عند التعرض للتنمر الإلكتروني؟",
    options: ["الرد بالإساءة", "الاحتفاظ بالأدلة والحظر والإبلاغ وطلب المساعدة", "نشر بيانات الشخص"],
    correct: 1,
    level: "متقدم"
  }
];

let currentQuestion = 0;
let quizScore = 0;
let questionAnswered = false;

const quizStart = document.getElementById("quizStart");
const quizArea = document.getElementById("quizArea");
const quizResult = document.getElementById("quizResult");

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
  questionAnswered = false;

  document.getElementById("quizQuestion").textContent = question.question;
  document.getElementById("quizCounter").textContent =
    "السؤال " + (currentQuestion + 1) + " من " + quizQuestions.length +
    " - المستوى: " + question.level;

  document.getElementById("quizScore").textContent = quizScore;
  document.getElementById("quizProgressBar").style.width =
    ((currentQuestion + 1) / quizQuestions.length * 100) + "%";

  document.getElementById("quizFeedback").textContent = "";

  const nextButton = document.getElementById("nextQuestion");
  nextButton.disabled = true;
  nextButton.textContent = currentQuestion === quizQuestions.length - 1
    ? "عرض النتيجة"
    : "السؤال التالي";

  const optionsElement = document.getElementById("quizOptions");
  optionsElement.innerHTML = "";

  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "choice-btn";
    button.textContent = option;

    button.addEventListener("click", () => {
      if (questionAnswered) return;

      questionAnswered = true;

      optionsElement.querySelectorAll("button").forEach((btn, i) => {
        btn.disabled = true;
        if (i === question.correct) btn.classList.add("correct");
      });

      if (index === question.correct) {
        quizScore++;
        totalPoints += 10;
        document.getElementById("quizFeedback").textContent = "إجابة صحيحة! أحسنت.";
      } else {
        button.classList.add("wrong");
        document.getElementById("quizFeedback").textContent =
          "إجابة غير صحيحة. راجع الإجابة الصحيحة وتعلم منها.";
      }

      document.getElementById("quizScore").textContent = quizScore;
      nextButton.disabled = false;
      updateAchievements();
    });

    optionsElement.appendChild(button);
  });
}

function showQuizResult() {
  quizArea.classList.add("d-none");
  quizResult.classList.remove("d-none");

  document.getElementById("finalScore").textContent = quizScore;

  document.getElementById("resultMessage").textContent =
    quizScore >= 4
      ? "رائع! لديك وعي رقمي ممتاز."
      : quizScore >= 2
        ? "أداء جيد! استمر في التعلم لتحسين وعيك الرقمي."
        : "لا بأس، يمكنك إعادة الاختبار والتعلم من الإجابات.";

  completedQuizzes++;

  if (quizScore >= 3) unlockBadge("champion");

  updateAchievements();
}

document.getElementById("startQuiz").addEventListener("click", startQuiz);

document.getElementById("nextQuestion").addEventListener("click", () => {
  if (!questionAnswered) return;

  if (currentQuestion < quizQuestions.length - 1) {
    currentQuestion++;
    showQuestion();
  } else {
    showQuizResult();
  }
});

document.getElementById("restartQuiz").addEventListener("click", startQuiz);

/* GENERAL SCENARIO */

document.querySelectorAll("#scenarioOptions .choice-btn").forEach(button => {
  button.addEventListener("click", () => {
    const buttons = document.querySelectorAll("#scenarioOptions .choice-btn");
    buttons.forEach(btn => btn.disabled = true);

    const feedback = document.getElementById("scenarioFeedback");

    if (button.dataset.correct === "true") {
      button.classList.add("correct");
      feedback.textContent = button.dataset.feedback;
      totalPoints += 10;
      unlockBadge("safe");
    } else {
      button.classList.add("wrong");
      feedback.textContent = button.dataset.feedback;
    }

    updateAchievements();
  });
});

/* CERTIFICATE */

document.getElementById("certificateBtn").addEventListener("click", () => {
  const nameInput = document.getElementById("studentName");
  const message = document.getElementById("certificateMessage");
  const name = nameInput.value.trim();

  if (!name) {
    message.textContent = "من فضلك اكتب اسمك أولًا.";
    return;
  }

  if (completedQuizzes < 1) {
    message.textContent = "أكمل الاختبار أولًا حتى تتمكن من إنشاء الشهادة.";
    return;
  }

  const safeName = name.replace(/[<>&"']/g, "");
  const certificateWindow = window.open("", "_blank");

  if (!certificateWindow) {
    message.textContent = "اسمح بفتح النوافذ المنبثقة لإنشاء الشهادة.";
    return;
  }

  const certificateHTML = `
    <!DOCTYPE html>
    <html lang="ar" dir="rtl">
    <head>
      <meta charset="UTF-8">
      <title>شهادة أمانك أونلاين</title>
      <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;900&display=swap" rel="stylesheet">
      <style>
        body{
          margin:0;min-height:100vh;display:grid;place-items:center;
          background:#030817;font-family:Cairo,sans-serif;color:white;padding:20px
        }
        .certificate{
          width:min(850px,95%);padding:55px 25px;text-align:center;
          border:5px double #00dcff;border-radius:25px;
          background:linear-gradient(145deg,#0a224e,#05112b);
          box-shadow:0 0 35px rgba(0,220,255,.2)
        }
        h1{color:#00dcff;font-size:38px}
        h2{font-size:32px;color:#e52de9}
        p{font-size:20px;line-height:2}
        .logo{font-size:26px;font-weight:900;color:#00dcff}
        button{
          margin-top:25px;padding:12px 30px;border:0;border-radius:30px;
          background:linear-gradient(110deg,#00d9ff,#286cff,#e52de9);
          color:white;font-size:17px;font-weight:bold
        }
        @media print{
          button{display:none}
          body{background:white}
          .certificate{print-color-adjust:exact;-webkit-print-color-adjust:exact}
        }
      </style>
    </head>
    <body>
      <div class="certificate">
        <div class="logo">AMANAK | أمانك أونلاين</div>
        <h1>شهادة الوعي الرقمي</h1>
        <p>نشهد بأن</p>
        <h2>${safeName}</h2>
        <p>قد أتم اختبار الوعي الرقمي في منصة أمانك أونلاين.</p>
        <p>© 2026 AMANAK</p>
        <button onclick="window.print()">طباعة الشهادة</button>
      </div>
    </body>
    </html>
  `;

  certificateWindow.document.open();
  certificateWindow.document.write(certificateHTML);
  certificateWindow.document.close();

  message.textContent = "تم إنشاء الشهادة بنجاح.";
});

/* INITIALIZE */

loadProgress();
restoreBadges();
updateAchievements();
updateChecklist();
updatePrivacy();
updatePasswordStrength();
renderPhishing();
