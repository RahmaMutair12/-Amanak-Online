
/* ======================================
   AMANAK ONLINE - JAVASCRIPT
====================================== */

const languageBtn = document.getElementById("languageBtn");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const startQuizBtn = document.getElementById("startQuiz");
const quizArea = document.getElementById("quizArea");
const backToTop = document.getElementById("backToTop");

let currentLanguage = "ar";
let currentQuestion = 0;
let score = 0;
let answered = false;

/* ======================================
   LANGUAGE SYSTEM
====================================== */

function changeLanguage(language) {
  currentLanguage = language;

  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.body.dir = language === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-ar][data-en]").forEach(element => {
    element.textContent = element.dataset[language];
  });

  languageBtn.textContent = language === "ar" ? "EN" : "AR";

  document.querySelector(".copyright").textContent =
    language === "ar"
      ? "جميع الحقوق محفوظة © 2026 AMANAK ONLINE"
      : "All Rights Reserved © 2026 AMANAK ONLINE";

  if (currentQuestion > 0 && currentQuestion <= questions.length) {
    renderQuestion();
  }
}

languageBtn.addEventListener("click", () => {
  changeLanguage(currentLanguage === "ar" ? "en" : "ar");
});

/* ======================================
   MOBILE MENU
====================================== */

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");

  menuToggle.textContent =
    navLinks.classList.contains("open") ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.textContent = "☰";
  });
});

/* ======================================
   QUIZ QUESTIONS
====================================== */

const questions = [
  {
    ar: "ما أفضل طريقة لحماية حسابك؟",
    en: "What is the best way to protect your account?",
    optionsAr: [
      "استخدام كلمة مرور قوية",
      "مشاركة كلمة المرور مع الأصدقاء",
      "استخدام نفس كلمة المرور في كل المواقع"
    ],
    optionsEn: [
      "Use a strong password",
      "Share your password with friends",
      "Use the same password everywhere"
    ],
    correct: 0,
    explanationAr: "كلمة المرور القوية والفريدة تساعد على حماية حسابك.",
    explanationEn: "A strong and unique password helps protect your account."
  },

  {
    ar: "ماذا تفعل عندما تصلك رسالة تحتوي على رابط مجهول؟",
    en: "What should you do when you receive an unknown link?",
    optionsAr: [
      "أضغط عليه فورًا",
      "أتحقق من مصدره قبل فتحه",
      "أرسله إلى أصدقائي"
    ],
    optionsEn: [
      "Click it immediately",
      "Verify its source before opening it",
      "Forward it to my friends"
    ],
    correct: 1,
    explanationAr: "يجب التأكد من مصدر الرابط وعدم فتح الروابط المشبوهة.",
    explanationEn: "Always verify the source and avoid suspicious links."
  },

  {
    ar: "ما المقصود بالمصادقة الثنائية؟",
    en: "What is two-factor authentication?",
    optionsAr: [
      "استخدام اسمين للحساب",
      "إضافة خطوة تحقق إضافية لتسجيل الدخول",
      "تغيير صورة الحساب"
    ],
    optionsEn: [
      "Using two usernames",
      "Adding an extra verification step when logging in",
      "Changing your profile picture"
    ],
    correct: 1,
    explanationAr: "المصادقة الثنائية تضيف طبقة حماية إضافية لحسابك.",
    explanationEn: "Two-factor authentication adds another layer of security."
  },

  {
    ar: "ما التصرف الصحيح عند التعرض للتنمر الإلكتروني؟",
    en: "What is the right response to cyberbullying?",
    optionsAr: [
      "الرد بالإساءة",
      "تجاهل الأمر دون إخبار أحد دائمًا",
      "حفظ الأدلة والإبلاغ وطلب المساعدة"
    ],
    optionsEn: [
      "Respond with insults",
      "Always ignore it without telling anyone",
      "Save evidence, report it and seek help"
    ],
    correct: 2,
    explanationAr: "احتفظ بالأدلة وأبلغ المنصة واستعن بشخص موثوق.",
    explanationEn: "Save evidence, report the behavior and seek trusted help."
  },

  {
    ar: "لماذا يجب تحديث التطبيقات باستمرار؟",
    en: "Why should you update your apps regularly?",
    optionsAr: [
      "لإصلاح الثغرات وتحسين الأمان",
      "لزيادة حجم الهاتف فقط",
      "لإبطاء الجهاز"
    ],
    optionsEn: [
      "To fix vulnerabilities and improve security",
      "Only to use more phone storage",
      "To slow down the device"
    ],
    correct: 0,
    explanationAr: "التحديثات تساعد على إصلاح الثغرات الأمنية وتحسين الحماية.",
    explanationEn: "Updates help fix security vulnerabilities and improve protection."
  }
];

/* ======================================
   START QUIZ
====================================== */

startQuizBtn.addEventListener("click", startQuiz);

function startQuiz() {
  currentQuestion = 0;
  score = 0;
  answered = false;

  startQuizBtn.style.display = "none";

  renderQuestion();

  quizArea.scrollIntoView({
    behavior: "smooth",
    block: "nearest"
  });
}

/* ======================================
   DISPLAY QUESTION
====================================== */

function renderQuestion() {
  if (currentQuestion >= questions.length) {
    showResult();
    return;
  }

  const question = questions[currentQuestion];

  const questionText =
    currentLanguage === "ar" ? question.ar : question.en;

  const options =
    currentLanguage === "ar" ? question.optionsAr : question.optionsEn;

  const progress = (currentQuestion / questions.length) * 100;

  quizArea.innerHTML = `
    <div class="quiz-progress">
      <span style="width:${progress}%"></span>
    </div>

    <p class="question-text">
      ${currentLanguage === "ar" ? "السؤال" : "Question"}
      ${currentQuestion + 1}
      ${currentLanguage === "ar" ? "من" : "of"}
      ${questions.length}
    </p>

    <h3 class="question-text">${questionText}</h3>

    <div class="quiz-options">
      ${options.map((option, index) => `
        <button class="quiz-option" data-index="${index}">
          ${index + 1}. ${option}
        </button>
      `).join("")}
    </div>

    <div id="feedbackArea"></div>
  `;

  answered = false;

  document.querySelectorAll(".quiz-option").forEach(button => {
    button.addEventListener("click", () => {
      selectAnswer(Number(button.dataset.index));
    });
  });
}

/* ======================================
   CHECK ANSWER
====================================== */

function selectAnswer(selectedIndex) {
  if (answered) return;

  answered = true;

  const question = questions[currentQuestion];
  const buttons = document.querySelectorAll(".quiz-option");

  buttons.forEach((button, index) => {
    button.disabled = true;

    if (index === question.correct) {
      button.classList.add("correct");
    }

    if (index === selectedIndex && selectedIndex !== question.correct) {
      button.classList.add("wrong");
    }
  });

  const isCorrect = selectedIndex === question.correct;

  if (isCorrect) {
    score++;
  }

  const feedbackArea = document.getElementById("feedbackArea");

  const message = currentLanguage === "ar"
    ? (isCorrect ? "✓ إجابة صحيحة، أحسنت!" : "✕ إجابة غير صحيحة.")
    : (isCorrect ? "✓ Correct answer! Well done!" : "✕ Incorrect answer.");

  const explanation = currentLanguage === "ar"
    ? question.explanationAr
    : question.explanationEn;

  const nextText = currentLanguage === "ar"
    ? (currentQuestion === questions.length - 1 ? "عرض النتيجة" : "السؤال التالي")
    : (currentQuestion === questions.length - 1 ? "Show Result" : "Next Question");

  feedbackArea.innerHTML = `
    <div class="quiz-feedback">
      <strong>${message}</strong>
      <p>${explanation}</p>

      <button class="btn btn-primary" id="nextQuestion">
        ${nextText}
      </button>
    </div>
  `;

  document.getElementById("nextQuestion").addEventListener("click", () => {
    currentQuestion++;
    renderQuestion();
  });
}

/* ======================================
   SHOW FINAL RESULT
====================================== */

function showResult() {
  const percentage = (score / questions.length) * 100;

  let resultMessage = "";

  if (currentLanguage === "ar") {
    if (score === 5) {
      resultMessage = "ممتاز! أنت بطل الأمان الرقمي 🏆";
    } else if (score >= 3) {
      resultMessage = "أحسنت! لديك وعي رقمي جيد 👏";
    } else {
      resultMessage = "تحتاج إلى تعلم المزيد عن الأمان الرقمي 💡";
    }
  } else {
    if (score === 5) {
      resultMessage = "Excellent! You are a Digital Safety Champion 🏆";
    } else if (score >= 3) {
      resultMessage = "Great! You have good digital awareness 👏";
    } else {
      resultMessage = "Keep learning about digital safety 💡";
    }
  }

  quizArea.innerHTML = `
    <div class="quiz-result">
      <div class="quiz-icon">🏆</div>

      <h3>
        ${currentLanguage === "ar" ? "اكتمل الاختبار!" : "Quiz Completed!"}
      </h3>

      <strong>${score} / ${questions.length}</strong>

      <p>${resultMessage}</p>

      <p>
        ${currentLanguage === "ar" ? "نسبة النجاح:" : "Your Score:"}
        ${percentage}%
      </p>

      <button class="btn btn-primary" id="retryQuiz">
        ${currentLanguage === "ar" ? "أعد الاختبار" : "Try Again"}
      </button>
    </div>
  `;

  document.getElementById("retryQuiz").addEventListener("click", startQuiz);
  startQuizBtn.style.display = "inline-flex";
}

/* ======================================
   BACK TO TOP
====================================== */

window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

/* ======================================
   INITIALIZATION
====================================== */

changeLanguage("ar");

console.log("AMANAK ONLINE is running successfully 🛡️");
