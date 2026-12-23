
/* =====================================
   AMANAK ONLINE - JAVASCRIPT
===================================== */

// 1. LANGUAGE SYSTEM

const translations = {
    ar: {
        nav: ["الرئيسية", "عن المشروع", "خدماتنا", "نصائح الأمان", "اختبر نفسك"],
        label: "🛡️ YOUR DIGITAL SAFETY MATTERS",
        title: "عالمك الرقمي يستحق",
        titleSpan: "حماية أقوى",
        intro: "اكتشف كيف تحمي بياناتك وحساباتك وخصوصيتك من المخاطر الرقمية، وتصفح الإنترنت بوعي وأمان.",
        explore: "اكتشف خدماتنا",
        quizButton: "اختبر معلوماتك",
        aboutLabel: "ABOUT US",
        aboutTitle: "ما هو أمانك أونلاين؟",
        aboutText: "منصة تعليمية تهدف إلى نشر الوعي الرقمي ومساعدة المستخدمين على استخدام الإنترنت بأمان.",
        aboutSub: "معرفة تحميك.. ووعي يصنع الفرق",
        aboutDesc: "نقدم معلومات مبسطة وتطبيقات تفاعلية تساعدك على التعرف على المخاطر الإلكترونية واتخاذ القرارات الصحيحة لحماية نفسك.",
        servicesLabel: "OUR SERVICES",
        servicesTitle: "اكتشف عالم الأمان الرقمي",
        servicesDesc: "تعلم المهارات الأساسية لحماية نفسك على الإنترنت.",
        tipsLabel: "SAFETY TIPS",
        tipsTitle: "قواعد ذهبية لحمايتك",
        quizLabel: "TEST YOUR KNOWLEDGE",
        quizTitle: "هل أنت مستعد لحماية نفسك؟",
        quizDesc: "اختبر معلوماتك في الأمان الرقمي واكتشف مدى وعيك بالمخاطر الإلكترونية.",
        quizHeading: "اختبار الأمان الرقمي",
        quizIntro: "مجموعة من الأسئلة التفاعلية لاختبار معرفتك بحماية الإنترنت.",
        start: "ابدأ الاختبار الآن",
        footer: "كن واعيًا.. كن آمنًا.. احمِ عالمك الرقمي.",
        services: [
            ["كشف الاحتيال الإلكتروني", "تعلم كيف تتعرف على الرسائل والروابط الاحتيالية وتتجنب الوقوع في الفخ."],
            ["حماية الحسابات", "تعرف على طرق حماية حساباتك واستخدام كلمات مرور قوية."],
            ["الخصوصية الرقمية", "تعلم كيف تحافظ على معلوماتك وصورك وبياناتك الشخصية."],
            ["التنمر الإلكتروني", "تعرف على كيفية التعامل مع التنمر والإساءة عبر الإنترنت."]
        ],
        tips: [
            "لا تشارك كلمة مرورك مع أي شخص.",
            "لا تضغط على روابط مجهولة المصدر.",
            "فعّل المصادقة الثنائية لحساباتك.",
            "لا تنشر بياناتك الشخصية علنًا.",
            "حدّث تطبيقاتك وأجهزتك باستمرار."
        ]
    },

    en: {
        nav: ["Home", "About", "Services", "Safety Tips", "Take the Quiz"],
        label: "🛡️ YOUR DIGITAL SAFETY MATTERS",
        title: "Your Digital World Deserves",
        titleSpan: "Stronger Protection",
        intro: "Discover how to protect your data, accounts and privacy from digital threats. Browse the internet safely and wisely.",
        explore: "Explore Services",
        quizButton: "Test Your Knowledge",
        aboutLabel: "ABOUT US",
        aboutTitle: "What is Amanak Online?",
        aboutText: "An educational platform designed to spread digital awareness and help people use the internet safely.",
        aboutSub: "Knowledge protects you. Awareness makes a difference.",
        aboutDesc: "We provide simple information and interactive activities to help you identify digital risks and make safer decisions.",
        servicesLabel: "OUR SERVICES",
        servicesTitle: "Explore Digital Safety",
        servicesDesc: "Learn the essential skills to protect yourself online.",
        tipsLabel: "SAFETY TIPS",
        tipsTitle: "Golden Rules for Your Safety",
        quizLabel: "TEST YOUR KNOWLEDGE",
        quizTitle: "Are You Ready to Protect Yourself?",
        quizDesc: "Test your digital safety knowledge and discover your awareness of online risks.",
        quizHeading: "Digital Safety Quiz",
        quizIntro: "Interactive questions to test your online safety knowledge.",
        start: "Start Quiz Now",
        footer: "Stay aware. Stay safe. Protect your digital world.",
        services: [
            ["Spot Online Scams", "Learn to identify suspicious messages and fraudulent links."],
            ["Account Protection", "Discover how to secure your accounts with strong passwords."],
            ["Digital Privacy", "Learn how to protect your personal information and photos."],
            ["Cyberbullying", "Learn how to deal with online bullying and abuse."]
        ],
        tips: [
            "Never share your password with anyone.",
            "Avoid clicking links from unknown sources.",
            "Enable two-factor authentication.",
            "Never publish your private information publicly.",
            "Keep your apps and devices updated."
        ]
    }
};


// 2. LANGUAGE SWITCHING

let currentLanguage = "ar";

const languageBtn = document.getElementById("languageBtn");

function changeLanguage() {
    currentLanguage = currentLanguage === "ar" ? "en" : "ar";

    const t = translations[currentLanguage];
    const english = currentLanguage === "en";

    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = english ? "ltr" : "rtl";
    document.body.setAttribute("dir", english ? "ltr" : "rtl");

    languageBtn.textContent = english ? "AR" : "EN";

    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach((link, index) => {
        link.textContent = t.nav[index];
    });

    document.querySelector(".hero-label").textContent = t.label;

    document.querySelector(".hero-text h1").childNodes[0].textContent = t.title + " ";

    document.querySelector(".hero-text h1 span").textContent = t.titleSpan;

    document.querySelector(".hero-text p").textContent = t.intro;

    document.querySelectorAll(".hero-buttons a")[0].textContent = t.explore;
    document.querySelectorAll(".hero-buttons a")[1].textContent = t.quizButton;

    const aboutHeading = document.querySelectorAll(".section-heading");

    aboutHeading[0].querySelector("span").textContent = t.aboutLabel;
    aboutHeading[0].querySelector("h2").textContent = t.aboutTitle;
    aboutHeading[0].querySelector("p").textContent = t.aboutText;

    document.querySelector(".about-box h3").textContent = t.aboutSub;
    document.querySelector(".about-box p").textContent = t.aboutDesc;

    aboutHeading[1].querySelector("span").textContent = t.servicesLabel;
    aboutHeading[1].querySelector("h2").textContent = t.servicesTitle;
    aboutHeading[1].querySelector("p").textContent = t.servicesDesc;

    document.querySelectorAll(".service-card").forEach((card, index) => {
        card.querySelector("h3").textContent = t.services[index][0];
        card.querySelector("p").textContent = t.services[index][1];
        card.querySelector("a").textContent = english ? "Learn more →" : "اعرف المزيد ←";
    });

    aboutHeading[2].querySelector("span").textContent = t.tipsLabel;
    aboutHeading[2].querySelector("h2").textContent = t.tipsTitle;

    document.querySelectorAll(".tip-item p").forEach((tip, index) => {
        tip.textContent = t.tips[index];
    });

    aboutHeading[3].querySelector("span").textContent = t.quizLabel;
    aboutHeading[3].querySelector("h2").textContent = t.quizTitle;
    aboutHeading[3].querySelector("p").textContent = t.quizDesc;

    document.querySelector(".quiz-box h3").textContent = t.quizHeading;
    document.querySelector(".quiz-box > p").textContent = t.quizIntro;
    document.getElementById("startQuiz").textContent = t.start;

    document.querySelector(".footer > .container > p").textContent = t.footer;

    // If a quiz is currently running, redraw it in the selected language.
    if (quizStarted && !quizFinished) {
        renderQuestion();
    } else if (quizFinished) {
        renderResult();
    }
}

languageBtn.addEventListener("click", changeLanguage);


// 3. QUIZ DATABASE

const questions = [
    {
        ar: "وصلتك رسالة تطلب كلمة مرور حسابك لتأكيد هويتك. ماذا تفعل؟",
        en: "You receive a message asking for your password to verify your identity. What should you do?",
        optionsAr: [
            "أرسل كلمة المرور فورًا",
            "أتجاهل الطلب وأتحقق من المصدر الرسمي",
            "أرسلها لصديقي"
        ],
        optionsEn: [
            "Send the password immediately",
            "Ignore the request and verify through the official source",
            "Send it to a friend"
        ],
        answer: 1,
        explainAr: "لا تشارك كلمة مرورك أبدًا. تحقق من خلال الموقع أو التطبيق الرسمي.",
        explainEn: "Never share your password. Verify through the official website or app."
    },

    {
        ar: "ما أفضل طريقة لتعزيز حماية حسابك؟",
        en: "What is a good way to strengthen your account security?",
        optionsAr: [
            "استخدام كلمة مرور سهلة",
            "استخدام كلمة المرور نفسها في كل المواقع",
            "تفعيل المصادقة الثنائية"
        ],
        optionsEn: [
            "Using an easy password",
            "Using the same password everywhere",
            "Enabling two-factor authentication"
        ],
        answer: 2,
        explainAr: "المصادقة الثنائية تضيف خطوة تحقق أخرى لحماية حسابك.",
        explainEn: "Two-factor authentication adds another verification step to protect your account."
    },

    {
        ar: "ماذا تفعل إذا وصلك رابط مجهول؟",
        en: "What should you do if you receive an unknown link?",
        optionsAr: [
            "أضغط عليه مباشرة",
            "أتحقق من مصدره ولا أفتحه إذا كان مشبوهًا",
            "أرسله للجميع"
        ],
        answer: 1,
        explainAr: "تحقق من مصدر الرابط، ولا تدخل بياناتك في صفحات غير موثوقة.",
        explainEn: "Check the link's source and never enter your information on untrusted pages."
    },

    {
        ar: "أي المعلومات التالية يجب ألا تنشرها علنًا؟",
        en: "Which of the following should not be shared publicly?",
        optionsAr: [
            "رقمك السري وبياناتك الشخصية",
            "معلومة عامة عن الدراسة",
            "رابط موقع تعليمي موثوق"
        ],
        answer: 0,
        explainAr: "بياناتك الشخصية والخاصة يجب أن تظل محمية.",
        explainEn: "Your private and personal information should remain protected."
    },

    {
        ar: "إذا تعرضت للتنمر الإلكتروني، ما التصرف الأفضل؟",
        en: "If you experience cyberbullying, what is the best response?",
        optionsAr: [
            "أرد بالإساءة",
            "أتجاهل الأمر دون إخبار أحد",
            "أحتفظ بالأدلة وأبلغ شخصًا موثوقًا والمنصة"
        ],
        answer: 2,
        explainAr: "احتفظ بالأدلة، واحظر الحساب عند الحاجة، واطلب مساعدة شخص بالغ موثوق.",
        explainEn: "Keep evidence, block the account if needed, and seek help from a trusted adult."
    }
];


// 4. QUIZ STATE

let currentQuestion = 0;
let score = 0;
let quizStarted = false;
let quizFinished = false;
let answered = false;

const quizArea = document.getElementById("quizArea");
const startQuizBtn = document.getElementById("startQuiz");


// 5. START QUIZ

startQuizBtn.addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;
    answered = false;
    quizStarted = true;
    quizFinished = false;

    startQuizBtn.style.display = "none";

    renderQuestion();

    quizArea.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});


// 6. DISPLAY QUESTION

function renderQuestion() {
    const q = questions[currentQuestion];
    const english = currentLanguage === "en";

    const question = english ? q.en : q.ar;
    const options = english ? q.optionsEn : q.optionsAr;

    const progress = ((currentQuestion) / questions.length) * 100;

    quizArea.innerHTML = `
        <div class="quiz-progress">
            <span style="width: ${progress}%"></span>
        </div>

        <p class="question-text">
            ${english ? "Question" : "السؤال"}
            ${currentQuestion + 1} / ${questions.length}
        </p>

        <h4>${question}</h4>

        <div class="options-list">
            ${options.map((option, index) => `
                <button class="quiz-option" data-index="${index}">
                    ${option}
                </button>
            `).join("")}
        </div>

        <div id="feedback"></div>
    `;

    answered = false;

    quizArea.querySelectorAll(".quiz-option").forEach(button => {
        button.addEventListener("click", () => {
            checkAnswer(Number(button.dataset.index));
        });
    });
}


// 7. CHECK ANSWER

function checkAnswer(selected) {
    if (answered) return;

    answered = true;

    const q = questions[currentQuestion];
    const correct = selected === q.answer;
    const english = currentLanguage === "en";

    if (correct) {
        score++;
    }

    quizArea.querySelectorAll(".quiz-option").forEach((button, index) => {
        button.disabled = true;

        if (index === q.answer) {
            button.classList.add("correct");
        }

        if (index === selected && !correct) {
            button.classList.add("wrong");
        }
    });

    const feedback = document.getElementById("feedback");

    feedback.innerHTML = `
        <div class="quiz-feedback">
            <strong>
                ${correct
                    ? (english ? "✓ Correct answer!" : "✓ إجابة صحيحة!")
                    : (english ? "✗ Not quite right" : "✗ إجابة غير صحيحة")}
            </strong>
            <p>
                ${english ? q.explainEn : q.explainAr}
            </p>

            <button class="btn btn-primary" id="nextQuestion">
                ${currentQuestion === questions.length - 1
                    ? (english ? "See Results" : "عرض النتيجة")
                    : (english ? "Next Question" : "السؤال التالي")}
            </button>
        </div>
    `;

    document.getElementById("nextQuestion").addEventListener("click", () => {
        currentQuestion++;

        if (currentQuestion < questions.length) {
            renderQuestion();
        } else {
            finishQuiz();
        }
    });
}


// 8. FINISH QUIZ

function finishQuiz() {
    quizFinished = true;
    quizStarted = false;

    const previousBest = Number(localStorage.getItem("amanakBestScore")) || 0;

    if (score > previousBest) {
        localStorage.setItem("amanakBestScore", score);
    }

    renderResult();
}


// 9. SHOW RESULT

function renderResult() {
    const english = currentLanguage === "en";
    const percentage = Math.round((score / questions.length) * 100);

    let message;

    if (percentage >= 80) {
        message = english
            ? "Excellent! You have strong digital safety awareness."
            : "ممتاز! لديك وعي قوي بالأمان الرقمي.";
    } else if (percentage >= 60) {
        message = english
            ? "Good job! Keep learning to improve your digital safety."
            : "جيد جدًا! استمر في التعلم لتعزيز أمانك الرقمي.";
    } else {
        message = english
            ? "Keep learning! Review the safety tips and try again."
            : "لا تقلق! راجع نصائح الأمان وحاول مرة أخرى.";
    }

    const best = Number(localStorage.getItem("amanakBestScore")) || score;

    quizArea.innerHTML = `
        <div class="quiz-result">
            <div class="quiz-icon">🏆</div>

            <h3>${english ? "Your Results" : "نتيجتك"}</h3>

            <strong>${score} / ${questions.length}</strong>

            <p>${percentage}%</p>

            <p>${message}</p>

            <p>
                ${english ? "Best Score:" : "أفضل نتيجة:"}
                ${best} / ${questions.length}
            </p>

            <button class="btn btn-primary" id="retryQuiz">
                ${english ? "Try Again" : "إعادة الاختبار"}
            </button>
        </div>
    `;

    startQuizBtn.style.display = "inline-flex";

    startQuizBtn.textContent = english
        ? "Start Quiz Again"
        : "ابدأ الاختبار من جديد";

    document.getElementById("retryQuiz").addEventListener("click", () => {
        startQuizBtn.click();
    });
}


// 10. INITIALIZE WEBSITE

console.log("AMANAK ONLINE is ready!");

console.log("Digital safety starts with awareness.");
