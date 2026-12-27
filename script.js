/* AMANAK - MAIN JAVASCRIPT */

let currentLanguage = "ar";
let totalPoints = 0;
let completedQuizzes = 0;
let earnedBadges = [];

const $ = id => document.getElementById(id);
const t = (ar, en) => currentLanguage === "ar" ? ar : en;

let toastTimer;
let phishingIndex = 0;
let phishingAnswered = false;
let currentQuestion = 0;
let quizScore = 0;
let lastCompletedScore = null;
let questionAnswered = false;
let quizActive = false;
let selectedAnswer = -1;

const solvedScenarios = new Set();

function showToast(message) {
  const toast = $("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

/* LANGUAGE */

function changeLanguage(language) {
  currentLanguage = language;

  document.documentElement.lang = language;
  document.documentElement.dir =
    language === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-ar][data-en]")
    .forEach(element => {
      element.textContent = element.dataset[language];
    });

  $("langBtn").textContent =
    language === "ar" ? "EN" : "AR";

  $("studentName").placeholder =
    t("اكتب اسمك هنا", "Enter your name");

  updatePasswordStrength();
  renderPhishing();
  updateQuizLanguage();

  if (certificateCard.style.display === "block") {
    renderCertificate();
  }
}

$("langBtn").addEventListener("click", () => {
  changeLanguage(currentLanguage === "ar" ? "en" : "ar");
});

/* MOBILE MENU */

const menuBtn = $("menuBtn");
const mainNav = $("mainNav");

menuBtn.addEventListener("click", () => {
  const open = mainNav.classList.toggle("show");
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.textContent = open ? "✕" : "☰";
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("show");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.textContent = "☰";
  });
});

/* SCROLL PROGRESS */

window.addEventListener("scroll", () => {
  const height =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

  const progress = height > 0
    ? window.scrollY / height * 100 : 0;

  if ($("scrollProgress")) {
    $("scrollProgress").style.width = progress + "%";
  }
});

/* PASSWORD CHECKER */

const passwordInput = $("passwordInput");
const strengthBar = $("strengthBar");
const passwordResult = $("passwordResult");
const togglePassword = $("togglePassword");

function updatePasswordStrength() {
  const password = passwordInput.value;

  if (!password) {
    strengthBar.style.width = "0%";
    passwordResult.textContent = t(
      "أدخل كلمة مرور افتراضية لتقييمها",
      "Enter a sample password to evaluate"
    );
    return;
  }

  let score = 0;

  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  strengthBar.style.width = score / 6 * 100 + "%";

  if (score <= 2) {
    passwordResult.textContent =
      t("كلمة المرور ضعيفة", "Weak password");
    strengthBar.style.background = "#d84d45";

  } else if (score <= 4) {
    passwordResult.textContent =
      t("كلمة المرور متوسطة", "Medium password");
    strengthBar.style.background = "#e7b64e";

  } else {
    passwordResult.textContent = t(
      "كلمة المرور قوية مبدئيًا",
      "Password appears strong"
    );
    strengthBar.style.background = "#26964b";
  }
}

passwordInput.addEventListener("input", updatePasswordStrength);

togglePassword.addEventListener("click", () => {
  const hidden = passwordInput.type === "password";
  passwordInput.type = hidden ? "text" : "password";
  togglePassword.textContent = hidden ? "🙈" : "👁️";
});

$("generatePassword").addEventListener("click", () => {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ" +
    "abcdefghijklmnopqrstuvwxyz" +
    "0123456789!@#$%&*";

  if (!window.crypto || !window.crypto.getRandomValues) {
    showToast(t(
      "توليد كلمة المرور غير متاح",
      "Password generation unavailable"
    ));
    return;
  }

  let password = "";
  const random = new Uint32Array(20);
  window.crypto.getRandomValues(random);

  for (let i = 0; i < random.length; i++) {
    password += chars[random[i] % chars.length];
  }

  passwordInput.value = password;
  passwordInput.type = "text";
  togglePassword.textContent = "🙈";
  updatePasswordStrength();
});

/* ACHIEVEMENTS */

function updateAchievements() {
  $("totalPoints").textContent = totalPoints;
  $("completedQuizzes").textContent = completedQuizzes;
  $("badgeCount").textContent = earnedBadges.length;
}

function unlockBadge(type) {
  if (earnedBadges.includes(type)) return;

  earnedBadges.push(type);

  const index = {
    safe: 0,
    expert: 1,
    champion: 2
  }[type];

  const badges = document.querySelectorAll(".badge-item");

  if (badges[index]) {
    badges[index].classList.remove("locked");
  }

  updateAchievements();
}

/* CHECKLIST */

const safetyChecks = document.querySelectorAll(".safety-check");

function updateChecklist() {
  const checked =
    document.querySelectorAll(".safety-check:checked").length;

  const percentage = safetyChecks.length
    ? Math.round(checked / safetyChecks.length * 100)
    : 0;

  $("checkPercent").textContent = percentage + "%";
  $("checkBar").style.width = percentage + "%";

  if (percentage === 100 && !earnedBadges.includes("safe")) {
    unlockBadge("safe");

    showToast(t(
      "أحسنت! حصلت على شارة حارس الأمان",
      "Safety Guardian badge unlocked"
    ));
  }
}

safetyChecks.forEach(check => {
  check.addEventListener("change", updateChecklist);
});

/* PHISHING SIMULATOR */

const phishingScenarios = [
  {
    title: "مبروك! ربحت جائزة!",
    titleEn: "Congratulations! You won a prize!",
    text: "رسالة مجهولة تطلب بياناتك لاستلام الجائزة.",
    textEn: "An unknown message asks for your details.",
    options: [
      ["أدخل بياناتي فورًا", "Enter my details", false],
      ["أتحقق من مصدر الرسالة", "Check the sender", true]
    ],
    feedback: "أحسنت! الجوائز المفاجئة قد تكون وسيلة للتصيد.",
    feedbackEn: "Unexpected prizes may be phishing."
  },
  {
    title: "تحديث بيانات الحساب",
    titleEn: "Account update",
    text: "وصلتك رسالة تطلب الضغط على رابط لتأكيد حسابك.",
    textEn: "A message asks you to confirm your account.",
    options: [
      ["أضغط على الرابط", "Click the link", false],
      ["أفتح الموقع الرسمي بنفسي", "Open the official website", true]
    ],
    feedback: "صحيح! استخدم الموقع الرسمي.",
    feedbackEn: "Correct! Use the official website."
  },
  {
    title: "طلب رمز التحقق",
    titleEn: "Verification code request",
    text: "شخص مجهول يطلب منك رمز التحقق.",
    textEn: "A stranger asks for your verification code.",
    options: [
      ["أرسل له الرمز", "Send the code", false],
      ["لا أشارك الرمز", "Keep the code private", true]
    ],
    feedback: "ممتاز! رمز التحقق خاص بك.",
    feedbackEn: "Keep verification codes private."
  },
  {
    title: "حساب ينتحل شخصية صديقك",
    titleEn: "Fake friend account",
    text: "حساب جديد يدعي أنه صديقك ويطلب معلومات شخصية.",
    textEn: "A new account claims to be your friend.",
    options: [
      ["أتأكد من صديقي بطريقة أخرى", "Verify another way", true],
      ["أرسل المعلومات", "Send information", false]
    ],
    feedback: "صحيح! تحقق من هوية الشخص أولًا.",
    feedbackEn: "Verify the person's identity first."
  },
  {
    title: "رسالة تهديد",
    titleEn: "Threatening message",
    text: "وصلتك رسالة تهديد من حساب مجهول.",
    textEn: "You receive a threatening message.",
    options: [
      ["أحتفظ بالدليل وأبلغ شخصًا موثوقًا",
       "Save evidence and tell a trusted person", true],
      ["أستجيب للتهديد", "Comply with the threat", false]
    ],
    feedback: "أحسنت! الإبلاغ وطلب المساعدة مهمان.",
    feedbackEn: "Reporting and asking for help matter."
  }
];

function renderPhishing() {
  const scenario = phishingScenarios[phishingIndex];

  $("phishingTitle").textContent =
    t(scenario.title, scenario.titleEn);

  $("phishingText").textContent =
    t(scenario.text, scenario.textEn);

  $("phishingFeedback").textContent = "";
  $("phishingOptions").innerHTML = "";
  phishingAnswered = false;

  scenario.options.forEach(option => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice-btn";
    button.textContent = t(option[0], option[1]);

    button.addEventListener("click", () => {
      if (phishingAnswered) return;
      phishingAnswered = true;

      $("phishingOptions").querySelectorAll("button")
        .forEach(btn => btn.disabled = true);

      if (option[2]) {
        button.classList.add("correct");

        if (!solvedScenarios.has(phishingIndex)) {
          totalPoints += 10;
          solvedScenarios.add(phishingIndex);
        }

        $("phishingFeedback").textContent =
          t(scenario.feedback, scenario.feedbackEn);

        unlockBadge("expert");

      } else {
        button.classList.add("wrong");

        $("phishingFeedback").textContent = t(
          "إجابة غير صحيحة، انتبه للعلامات المشبوهة.",
          "Incorrect. Watch for suspicious signs."
        );
      }

      updateAchievements();
    });

    $("phishingOptions").appendChild(button);
  });
}

$("nextPhishing").addEventListener("click", () => {
  phishingIndex =
    (phishingIndex + 1) % phishingScenarios.length;
  renderPhishing();
});

/* QUIZ QUESTIONS */

const quizQuestions = [
  {
    q: "ما أفضل طريقة لحماية حسابك؟",
    en: "What is the best way to protect your account?",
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
    q: "ماذا تفعل عند وصول رابط مجهول؟",
    en: "What should you do with an unknown link?",
    options: ["أفتحه فورًا", "أتحقق من مصدره", "أرسل بياناتي"],
    optionsEn: ["Open it immediately", "Check its source", "Send my details"],
    correct: 1
  },
  {
    q: "ما المقصود بالمصادقة الثنائية؟",
    en: "What is two-factor authentication?",
    options: [
      "استخدام عاملين للتحقق من الهوية",
      "كلمة مرور قصيرة",
      "إلغاء حماية الحساب"
    ],
    optionsEn: [
      "Using two factors to verify identity",
      "A short password",
      "Removing account protection"
    ],
    correct: 0
  },
  {
    q: "هل يجب مشاركة رمز التحقق؟",
    en: "Should you share your verification code?",
    options: ["نعم مع الجميع", "نعم مع الأصدقاء", "لا، يجب الحفاظ عليه سرًا"],
    optionsEn: ["Yes, with everyone", "Yes, with friends", "No, keep it private"],
    correct: 2
  },
  {
    q: "ما التصرف الصحيح عند الاشتباه في رسالة احتيالية؟",
    en: "What should you do with a suspected scam message?",
    options: ["أضغط على الرابط", "أبلغ عنها وأتجنب التفاعل معها", "أرسل بياناتي"],
    optionsEn: ["Click the link", "Report it and avoid interacting", "Send my details"],
    correct: 1
  },
  {
    q: "كيف تتعامل مع التنمر الإلكتروني؟",
    en: "How should you respond to cyberbullying?",
    options: ["أرد بالإساءة", "أشارك الإساءة", "أبلغ شخصًا موثوقًا وأحفظ الدليل"],
    optionsEn: ["Respond with abuse", "Share the abuse", "Tell a trusted person and save evidence"],
    correct: 2
  },
  {
    q: "هل من الآمن نشر عنوان منزلك؟",
    en: "Is it safe to post your home address?",
    options: ["نعم دائمًا", "لا، يجب الحفاظ على خصوصيته", "نعم لأي شخص"],
    optionsEn: ["Yes, always", "No, keep it private", "Yes, with anyone"],
    correct: 1
  },
  {
    q: "كيف تتحقق من صحة الأخبار؟",
    en: "How can you verify news?",
    options: ["أقارنها بمصادر موثوقة", "أشاركها فورًا", "أصدق كل ما أراه"],
    optionsEn: ["Compare with reliable sources", "Share it immediately", "Believe everything"],
    correct: 0
  },
  {
    q: "ماذا تفعل عند تعرضك للابتزاز الإلكتروني؟",
    en: "What should you do if someone blackmails you online?",
    options: ["أستجيب للتهديد", "أحتفظ بالأدلة وأطلب المساعدة", "أرسل المزيد من المعلومات"],
    optionsEn: ["Comply with the threat", "Save evidence and ask for help", "Send more information"],
    correct: 1
  },
  {
    q: "كيف تحمي جهازك من المخاطر الرقمية؟",
    en: "How can you protect your device?",
    options: ["أفتح كل الملفات المجهولة", "أشارك كلمات المرور", "أحدث النظام والتطبيقات"],
    optionsEn: ["Open every unknown file", "Share passwords", "Update the system and apps"],
    correct: 2
  }
];

/* QUIZ SYSTEM */

const quizStart = $("quizStart");
const quizArea = $("quizArea");
const quizResult = $("quizResult");

function startQuiz() {
  currentQuestion = 0;
  quizScore = 0;
  selectedAnswer = -1;
  quizActive = true;

  certificateCard.style.display = "none";
  $("certificateMessage").textContent = "";

  quizStart.classList.add("d-none");
  quizResult.classList.add("d-none");
  quizArea.classList.remove("d-none");

  showQuestion();
}

function showQuestion() {
  const question = quizQuestions[currentQuestion];
  if (!question) return;

  questionAnswered = false;
  selectedAnswer = -1;

  $("quizQuestion").textContent = t(question.q, question.en);

  $("quizCounter").textContent = t(
    `السؤال ${currentQuestion + 1} من ${quizQuestions.length}`,
    `Question ${currentQuestion + 1} of ${quizQuestions.length}`
  );

  $("quizScore").textContent = quizScore;

  $("quizProgressBar").style.width =
    (currentQuestion + 1) / quizQuestions.length * 100 + "%";

  $("quizFeedback").textContent = "";
  $("nextQuestion").disabled = true;

  $("nextQuestion").textContent =
    t("السؤال التالي", "Next question");

  $("quizOptions").innerHTML = "";

  const options = t(question.options, question.optionsEn);

  options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice-btn";
    button.textContent = option;

    button.addEventListener("click", () => {
      if (questionAnswered) return;

      questionAnswered = true;
      selectedAnswer = index;

      const correct = index === question.correct;

      $("quizOptions").querySelectorAll("button")
        .forEach((btn, i) => {
          btn.disabled = true;

          if (i === question.correct) {
            btn.classList.add("correct");
          }
        });

      if (correct) {
        quizScore++;
        totalPoints += 10;

        $("quizFeedback").textContent =
          t("إجابة صحيحة! أحسنت.", "Correct answer! Well done.");

      } else {
        button.classList.add("wrong");

        $("quizFeedback").textContent =
          t("إجابة غير صحيحة.", "Incorrect answer.");
      }

      $("quizScore").textContent = quizScore;
      $("nextQuestion").disabled = false;

      if (currentQuestion === quizQuestions.length - 1) {
        $("nextQuestion").textContent =
          t("عرض النتيجة", "Show result");
      }

      updateAchievements();
    });

    $("quizOptions").appendChild(button);
  });
}

/* QUIZ LANGUAGE */

function updateQuizLanguage() {
  if (!quizActive) {
    if (lastCompletedScore !== null) updateResultMessage();
    return;
  }

  const question = quizQuestions[currentQuestion];
  if (!question) return;

  if (!questionAnswered) {
    showQuestion();
    return;
  }

  $("quizQuestion").textContent = t(question.q, question.en);

  $("quizCounter").textContent = t(
    `السؤال ${currentQuestion + 1} من ${quizQuestions.length}`,
    `Question ${currentQuestion + 1} of ${quizQuestions.length}`
  );

  const options = t(question.options, question.optionsEn);

  $("quizOptions").querySelectorAll("button")
    .forEach((btn, index) => {
      btn.textContent = options[index];
    });

  $("quizFeedback").textContent =
    selectedAnswer === question.correct
      ? t("إجابة صحيحة! أحسنت.", "Correct answer!")
      : t("إجابة غير صحيحة.", "Incorrect answer.");

  $("nextQuestion").textContent =
    currentQuestion === quizQuestions.length - 1
      ? t("عرض النتيجة", "Show result")
      : t("السؤال التالي", "Next question");
}

/* QUIZ RESULT */

function updateResultMessage() {
  $("resultMessage").textContent =
    lastCompletedScore >= 7
      ? t(
          "رائع! لديك وعي رقمي ممتاز.",
          "Excellent! You have great digital awareness."
        )
      : t(
          "استمر في التعلم وحاول مرة أخرى.",
          "Keep learning and try again."
        );
}

function showQuizResult() {
  quizActive = false;
  lastCompletedScore = quizScore;

  quizArea.classList.add("d-none");
  quizResult.classList.remove("d-none");

  $("finalScore").textContent =
    quizScore + " / " + quizQuestions.length;

  updateResultMessage();
  completedQuizzes++;

  if (quizScore >= 7) {
    unlockBadge("champion");

    showToast(t(
      "حصلت على شارة بطل الوعي الرقمي!",
      "Digital Champion badge unlocked!"
    ));
  }

  updateAchievements();
}

$("startQuiz").addEventListener("click", startQuiz);
$("restartQuiz").addEventListener("click", startQuiz);

$("nextQuestion").addEventListener("click", () => {
  if (!questionAnswered || !quizActive) return;

  if (currentQuestion < quizQuestions.length - 1) {
    currentQuestion++;
    showQuestion();
  } else {
    showQuizResult();
  }
});

/* CERTIFICATE INSIDE THE WEBSITE */

const certificateCard = document.createElement("div");
certificateCard.id = "certificateCard";

certificateCard.style.cssText = `
  display: none;
  margin: 25px auto;
  padding: 35px 20px;
  max-width: 850px;
  background: linear-gradient(135deg, #ffffff, #edf8f2);
  border: 8px double #176b59;
  border-radius: 20px;
  text-align: center;
  color: #193d35;
  box-shadow: 0 10px 30px rgba(0,0,0,0.12);
  overflow-wrap: anywhere;
  box-sizing: border-box;
`;

$("certificateMessage").insertAdjacentElement(
  "afterend", certificateCard
);

function renderCertificate() {
  const name = $("studentName").value.trim();

  certificateCard.innerHTML = `
    <div style="font-size:55px;">🛡️</div>

    <div style="
      font-size:32px;
      font-weight:bold;
      color:#176b59;
      letter-spacing:3px;
    ">AMANAK</div>

    <div style="
      width:80%;
      height:3px;
      background:#c49b42;
      margin:20px auto;
    "></div>

    <h1 id="certTitle" style="
      color:#176b59;
      font-size:32px;
      margin:20px 0;
    "></h1>

    <p id="certIntro" style="
      font-size:20px;
      line-height:1.8;
    "></p>

    <h2 id="certName" style="
      color:#a7791e;
      font-size:32px;
      margin:20px 0;
    "></h2>

    <p id="certText" style="
      font-size:20px;
      line-height:1.8;
    "></p>

    <h3 id="certScore" style="
      color:#176b59;
      font-size:24px;
    "></h3>

    <div style="font-size:45px;">🏆</div>

    <p id="certDate" style="
      font-size:16px;
      color:#527166;
    "></p>

    <div style="
      width:80%;
      height:3px;
      background:#c49b42;
      margin:20px auto;
    "></div>

    <button type="button" id="printCertificate" style="
      background:#176b59;
      color:white;
      border:none;
      border-radius:12px;
      padding:12px 24px;
      font-size:17px;
      cursor:pointer;
    "></button>
  `;

  $("certTitle").textContent =
    t("شهادة الوعي الرقمي", "Digital Awareness Certificate");

  $("certIntro").textContent =
    t("تشهد منصة أمانك بأن الطالب/ة", "AMANAK certifies that");

  $("certName").textContent = name;

  $("certText").textContent = t(
    "قد أتم الاختبار التفاعلي للوعي بالأمان الرقمي.",
    "Has completed the interactive digital safety quiz."
  );

  $("certScore").textContent = t(
    `الدرجة: ${lastCompletedScore} من ${quizQuestions.length}`,
    `Score: ${lastCompletedScore} / ${quizQuestions.length}`
  );

  $("certDate").textContent = new Date().toLocaleDateString(
    currentLanguage === "ar" ? "ar-EG" : "en-GB"
  );

  $("printCertificate").textContent = t(
    "🖨️ طباعة الشهادة أو حفظها PDF",
    "🖨️ Print or save as PDF"
  );

  $("printCertificate").addEventListener("click", () => {
    window.print();
  });

  certificateCard.style.display = "block";
}

/* CERTIFICATE BUTTON */

$("certificateBtn").addEventListener("click", () => {
  const name = $("studentName").value.trim();
  const message = $("certificateMessage");

  certificateCard.style.display = "none";

  if (!name) {
    message.textContent =
      t("من فضلك اكتب اسمك أولًا.", "Please enter your name first.");

    $("studentName").focus();
    return;
  }

  if (lastCompletedScore === null || quizActive) {
    message.textContent = t(
      "أكمل الاختبار أولًا للحصول على الشهادة.",
      "Complete the quiz first to receive your certificate."
    );
    return;
  }

  renderCertificate();

  message.textContent = t(
    "🎉 مبروك! ظهرت شهادتك بنجاح.",
    "🎉 Congratulations! Your certificate is ready."
  );

  certificateCard.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
});

/* INITIALIZE */

changeLanguage("ar");
updateAchievements();
updateChecklist();

console.log("AMANAK is ready");
