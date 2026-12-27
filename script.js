document.addEventListener("DOMContentLoaded", () => {
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];

  const translations = {
    ar: {
      navHome:"الرئيسية", navAbout:"عن المنصة", navTools:"أدوات الأمان",
      navCompetition:"المسابقة", navBullying:"مكافحة التنمر",
      navPrivacy:"الخصوصية", navQuiz:"الاختبارات",
      navKids:"قسم الأطفال", navHelp:"المساعدة",

      heroEyebrow:"حمايتك تبدأ بوعيك",
      heroTitle:"أمانك أونلاين",
      heroText:"عالم رقمي أكثر أمانًا يبدأ بخطوة وعي منك. تعلم كيف تحمي نفسك وخصوصيتك على الإنترنت.",
      exploreBtn:"اكتشف أدوات الأمان", learnBtn:"اعرف المزيد",

      aboutEyebrow:"من نحن", aboutTitle:"عن أمانك أونلاين",
      aboutText:"منصة توعوية تساعدك على فهم المخاطر الرقمية والتعامل معها بطريقة آمنة ومسؤولة.",
      aboutCard1Title:"حماية الخصوصية",
      aboutCard1Text:"تعرف على طرق حماية بياناتك ومعلوماتك الشخصية.",
      aboutCard2Title:"مواجهة التنمر",
      aboutCard2Text:"تعلم كيف تتصرف عند التعرض للتنمر الإلكتروني.",
      aboutCard3Title:"الوعي الرقمي",
      aboutCard3Text:"اكتسب مهارات تساعدك على اتخاذ قرارات رقمية صحيحة.",

      toolsEyebrow:"مختبر الأمان",
      toolsTitle:"أدوات تساعدك على الحماية",
      toolsText:"جرب الأدوات التالية وتعلم أساسيات الأمان الرقمي.",

      passwordTitle:"فاحص قوة كلمة المرور",
      passwordText:"اكتب كلمة مرور تجريبية لمعرفة مدى قوتها. لا تدخل كلمة مرورك الحقيقية.",
      passwordPlaceholder:"اكتب كلمة مرور تجريبية",
      showPassword:"إظهار", hidePassword:"إخفاء",
      passwordWaiting:"نتيجة الفحص ستظهر هنا.",
      passwordWeak:"كلمة المرور ضعيفة. جرب إضافة أحرف وأرقام ورموز.",
      passwordMedium:"كلمة المرور متوسطة. يمكنك تحسينها أكثر.",
      passwordStrong:"كلمة المرور قوية وفقًا للفحص المبدئي.",

      checklistTitle:"قائمة الأمان الرقمي",
      checklistText:"حدد الخطوات التي تطبقها بالفعل.",
      check1:"أستخدم كلمة مرور قوية.",
      check2:"أفعل التحقق بخطوتين.",
      check3:"لا أشارك بياناتي الشخصية.",
      check4:"أتحقق من الروابط قبل فتحها.",
      check5:"أحدث التطبيقات باستمرار.",
      completion:"نسبة إكمال القائمة",

      phishingTitle:"محاكي التصيد الإلكتروني",
      phishingIntro:"اختر التصرف الصحيح في الموقف التالي.",
      nextScenario:"الموقف التالي",
      phishingCorrect:"إجابة صحيحة! لا تضغط على الروابط المشبوهة وتحقق من مصدر الرسالة.",
      phishingWrong:"هذا ليس الخيار الآمن. لا تضغط على الرابط وتحقق من المصدر الرسمي.",

      competitionEyebrow:"تحدَّ نفسك",
      competitionTitle:"مسابقة أمانك الرقمية",
      competitionIntro:"اختبر مهاراتك في الأمان الرقمي من خلال مجموعة من التحديات. اختر التحدي وابدأ رحلتك!",
      competition1Title:"تحدي اكتشاف التصيد",
      competition1Text:"هل تستطيع تمييز الرسائل والروابط المشبوهة؟ اختبر قدرتك على اكتشاف محاولات الاحتيال.",
      competition2Title:"تحدي المعلومات",
      competition2Text:"أجب عن أسئلة متنوعة واكتشف مدى معرفتك بقواعد الأمان الرقمي.",
      competition3Title:"تحدي حماية الخصوصية",
      competition3Text:"راجع إعداداتك وتعرف على الخطوات التي تحافظ على بياناتك الشخصية.",
      competition4Title:"تحدي القرار الآمن",
      competition4Text:"واجه مواقف من الحياة الرقمية واختر التصرف الأكثر أمانًا.",
      competitionStart:"ابدأ التحدي",

      messageEyebrow:"تحليل الرسائل",
      messageTitle:"افحص رسالة مشبوهة",
      messageIntro:"أدخل نصًا تجريبيًا لمعرفة بعض العلامات التي قد تشير إلى رسالة احتيالية.",
      messagePlaceholder:"ضع نص الرسالة هنا...",
      analyzeBtn:"تحليل الرسالة",
      analysisWaiting:"نتيجة التحليل ستظهر هنا.",
      analysisNote:"هذا فحص توعوي محلي يعتمد على كلمات وعلامات شائعة، وليس خدمة ذكاء اصطناعي متصلة أو حكمًا مؤكدًا على الرسالة. لا ترسل معلومات شخصية.",
      analysisEmpty:"اكتب نص الرسالة أولًا حتى نتمكن من فحصه.",
      analysisRisk:"تنبيه: وجد الفحص بعض العلامات التي قد تشير إلى رسالة مشبوهة:",
      analysisSafe:"لم تظهر علامات واضحة من الكلمات التي يفحصها النموذج البسيط، لكن هذا لا يضمن أن الرسالة آمنة. تحقق من المصدر دائمًا.",

      bullyingEyebrow:"كن واعيًا",
      bullyingTitle:"كيف تتعامل مع التنمر الإلكتروني؟",
      bullyingIntro:"اختر التصرف الأنسب في الموقف التالي.",
      bullyingQuestion:"شخص يرسل لك تعليقات جارحة بشكل متكرر على حسابك. ماذا تفعل؟",
      bullyingWrong1:"أرد عليه بإهانات أقوى.",
      bullyingRight:"أحتفظ بالأدلة وأحظره وأبلغ عنه وأطلب المساعدة.",
      bullyingWrong2:"أنشر بياناته الشخصية للانتقام.",
      correctFeedback:"أحسنت! احتفظ بالأدلة، واستخدم الحظر والإبلاغ، واطلب المساعدة.",
      wrongFeedback:"هذا التصرف قد يزيد المشكلة. اختر طريقة آمنة ولا تنتقم أو تنشر بيانات شخصية.",

      privacyEyebrow:"بياناتك أمانة",
      privacyTitle:"راجع إعدادات خصوصيتك",
      privacyIntro:"ضع علامة أمام الخطوات التي تهتم بها لحماية حساباتك.",
      privacy1:"حساباتي مضبوطة على الخصوصية المناسبة.",
      privacy2:"أراجع أذونات التطبيقات.",
      privacy3:"لا أشارك موقعي مع الغرباء.",
      privacy4:"لا أشارك كلمات المرور مع أي شخص.",
      privacy5:"أفكر قبل نشر الصور والمعلومات.",
      privacyProgress:"مؤشر الخصوصية",
      privacyMessageLow:"ما زال هناك المزيد من الخطوات التي يمكنك تطبيقها لحماية خصوصيتك.",
      privacyMessageHigh:"رائع! أنت تهتم بعدد جيد من خطوات حماية الخصوصية.",

      quizEyebrow:"اختبر معلوماتك",
      quizTitle:"اختبار الأمان الرقمي",
      quizIntro:"أجب عن الأسئلة وتعرف على مدى فهمك لمبادئ الأمان الرقمي.",
      quizStartTitle:"هل أنت مستعد للاختبار؟",
      quizStartText:"يتكون الاختبار من خمسة أسئلة قصيرة.",
      startBtn:"ابدأ الاختبار",
      scoreLabel:"النتيجة:",
      nextQuestion:"السؤال التالي",
      quizFinished:"انتهى الاختبار!",
      yourScore:"نتيجتك:",
      retryBtn:"إعادة الاختبار",
      quizExcellent:"ممتاز! لديك فهم جيد لمبادئ الأمان الرقمي.",
      quizGood:"أداء جيد! راجع المعلومات وحاول مرة أخرى.",
      quizTry:"واصل التعلم والتدريب، وستتحسن معرفتك بالأمان الرقمي.",
      questionWord:"السؤال", ofWord:"من",
      quizCorrect:"إجابة صحيحة!",
      quizWrong:"ليست الإجابة الصحيحة. راجع المعلومة وحاول التعلم منها.",

      kidsEyebrow:"مساحة آمنة للصغار",
      kidsTitle:"تعلم الأمان على الإنترنت",
      kidsIntro:"اختر التصرف الآمن في الموقف التالي.",
      kidsQuestion:"شخص لا تعرفه يطلب منك عنوان منزلك. ماذا تفعل؟",
      kidsWrong:"أرسل له العنوان.",
      kidsRight:"لا أرسل أي معلومات وأخبر شخصًا بالغًا أثق به.",
      kidsCorrect:"إجابة صحيحة! لا تشارك معلوماتك الشخصية مع الغرباء، وأخبر شخصًا بالغًا تثق به.",
      kidsIncorrect:"لا تشارك عنوانك أو معلوماتك الشخصية مع شخص لا تعرفه.",

      scenarioEyebrow:"فكر قبل أن تتصرف",
      scenarioTitle:"لعبة القرار الآمن",
      scenarioQuestion:"شخص لا تعرفه يطلب منك صورك وعنوانك. ماذا تفعل؟",
      scenarioWrong:"أرسل له المعلومات.",
      scenarioRight:"لا أرسلها وأحظر الحساب وأخبر شخصًا موثوقًا.",
      scenarioCorrect:"قرار آمن! لا تشارك بياناتك مع الغرباء واطلب المساعدة عند الحاجة.",
      scenarioIncorrect:"هذا قرار غير آمن. لا ترسل صورك أو عنوانك لشخص لا تعرفه.",

      helpEyebrow:"لست وحدك",
      helpTitle:"ماذا تفعل عند التعرض لمشكلة؟",
      helpIntro:"اتبع هذه الخطوات العامة إذا واجهت تهديدًا أو تنمرًا أو محاولة احتيال.",
      help1Title:"احتفظ بالأدلة",
      help1Text:"احتفظ بنسخ من الرسائل أو لقطات الشاشة دون إعادة نشرها.",
      help2Title:"أوقف التواصل",
      help2Text:"استخدم الحظر والإبلاغ من داخل المنصة المعنية.",
      help3Title:"اطلب المساعدة",
      help3Text:"تحدث مع شخص بالغ موثوق أو جهة مختصة عند الحاجة.",

      certificateEyebrow:"خطوة نحو وعي أكبر",
      certificateTitle:"شهادة إتمام التعلم",
      certificateIntro:"اكتب اسمك لإنشاء شهادة تقديرية بعد استكشاف محتوى المنصة.",
      namePlaceholder:"اكتب اسمك",
      certificateBtn:"إنشاء الشهادة",
      certificateEmpty:"اكتب اسمك أولًا لإنشاء الشهادة.",
      certificateReady:"تم تجهيز الشهادة. يمكنك طباعتها أو حفظها بصيغة PDF.",
      certificateHeading:"شهادة تقدير",
      certificateLine:"تشهد منصة أمانك أونلاين بأن",
      certificateLine2:"قد أتم استكشاف محتوى التوعية بالأمان الرقمي.",
      certificateFooter:"حمايتك تبدأ بوعيك",

      footerText:"أمانك أونلاين — حمايتك تبدأ بوعيك.",
      rights:"جميع الحقوق محفوظة.",

      phishingScenarios:[
        {
          title:"رسالة جائزة غير متوقعة",
          text:"وصلتك رسالة تخبرك أنك ربحت جائزة وتطلب الضغط على رابط وإدخال بياناتك.",
          options:[
            "أضغط على الرابط بسرعة.",
            "أتحقق من المصدر الرسمي ولا أشارك بياناتي.",
            "أرسل كلمة المرور للتأكد."
          ],
          correct:1
        },
        {
          title:"رابط من شخص مجهول",
          text:"أرسل لك حساب لا تعرفه رابطًا غريبًا وطلب منك تسجيل الدخول.",
          options:[
            "أفتح الرابط وأدخل بياناتي.",
            "أعيد إرسال الرابط لأصدقائي.",
            "لا أفتحه وأتحقق من الموقع الرسمي."
          ],
          correct:2
        },
        {
          title:"طلب رمز التحقق",
          text:"اتصل بك شخص وطلب رمز التحقق الذي وصلك على هاتفك.",
          options:[
            "أعطيه الرمز.",
            "لا أشارك الرمز مع أي شخص.",
            "أنشر الرمز في مجموعة."
          ],
          correct:1
        }
      ],

      quizQuestions:[
        {
          q:"ما التصرف الصحيح عند وصول رابط مجهول؟",
          a:["أفتحه فورًا","أتحقق من مصدره قبل فتحه","أرسل بياناتي"],
          c:1
        },
        {
          q:"هل يجب مشاركة كلمة المرور مع الأصدقاء؟",
          a:["نعم","فقط عبر الرسائل","لا، يجب الحفاظ عليها سرية"],
          c:2
        },
        {
          q:"ماذا تفعل عند التعرض للتنمر الإلكتروني؟",
          a:["أنتقم","أحتفظ بالأدلة وأبلغ وأطلب المساعدة","أنشر بيانات الشخص"],
          c:1
        },
        {
          q:"ما فائدة التحقق بخطوتين؟",
          a:["إضافة طبقة حماية للحساب","إلغاء كلمة المرور","مشاركة الحساب"],
          c:0
        },
        {
          q:"هل من الآمن نشر عنوان المنزل للعامة؟",
          a:["نعم دائمًا","لا، يجب حماية المعلومات الشخصية","فقط مع الغرباء"],
          c:1
        }
      ]
    },

    en: {
      navHome:"Home",
      navAbout:"About",
      navTools:"Safety Tools",
      navCompetition:"Competition",
      navBullying:"Cyberbullying",
      navPrivacy:"Privacy",
      navQuiz:"Quiz",
      navKids:"Kids Corner",
      navHelp:"Get Help",

      heroEyebrow:"Your protection starts with awareness",
      heroTitle:"AMANAK Online",
      heroText:"A safer digital world starts with awareness. Learn how to protect yourself and your privacy online.",
      exploreBtn:"Explore Safety Tools",
      learnBtn:"Learn More",

      aboutEyebrow:"Who We Are",
      aboutTitle:"About AMANAK Online",
      aboutText:"An awareness platform that helps you understand digital risks and respond to them safely and responsibly.",
      aboutCard1Title:"Privacy Protection",
      aboutCard1Text:"Learn how to protect your data and personal information.",
      aboutCard2Title:"Stand Against Bullying",
      aboutCard2Text:"Learn what to do when you experience cyberbullying.",
      aboutCard3Title:"Digital Awareness",
      aboutCard3Text:"Build skills that help you make safer digital decisions.",

      toolsEyebrow:"Safety Lab",
      toolsTitle:"Tools That Help Protect You",
      toolsText:"Try these tools and learn the basics of digital safety.",

      passwordTitle:"Password Strength Checker",
      passwordText:"Enter a sample password to check its strength. Do not enter your real password.",
      passwordPlaceholder:"Enter a sample password",
      showPassword:"Show",
      hidePassword:"Hide",
      passwordWaiting:"Your password check will appear here.",
      passwordWeak:"This password is weak. Try adding letters, numbers, and symbols.",
      passwordMedium:"This password is fair. You can make it stronger.",
      passwordStrong:"This password is strong based on this basic check.",

      checklistTitle:"Digital Safety Checklist",
      checklistText:"Check the steps you already follow.",
      check1:"I use a strong password.",
      check2:"I enable two-factor authentication.",
      check3:"I do not share personal information.",
      check4:"I check links before opening them.",
      check5:"I keep my apps updated.",
      completion:"Checklist completion",

      phishingTitle:"Phishing Simulator",
      phishingIntro:"Choose the safest response to this situation.",
      nextScenario:"Next Scenario",
      phishingCorrect:"Correct! Avoid suspicious links and verify the message source.",
      phishingWrong:"That is not the safest choice. Avoid the link and check the official source.",

      competitionEyebrow:"Challenge Yourself",
      competitionTitle:"AMANAK Digital Competition",
      competitionIntro:"Test your digital safety skills through a collection of challenges. Choose a challenge and begin!",
      competition1Title:"Phishing Detection Challenge",
      competition1Text:"Can you identify suspicious messages and links? Test your ability to recognize scam attempts.",
      competition2Title:"Knowledge Challenge",
      competition2Text:"Answer different questions and discover how much you know about digital safety.",
      competition3Title:"Privacy Protection Challenge",
      competition3Text:"Review your settings and learn how to protect your personal information.",
      competition4Title:"Safe Decision Challenge",
      competition4Text:"Face digital-life situations and choose the safest response.",
      competitionStart:"Start Challenge",

      messageEyebrow:"Message Analysis",
      messageTitle:"Check a Suspicious Message",
      messageIntro:"Enter sample text to look for signs that may indicate a scam message.",
      messagePlaceholder:"Paste the message text here...",
      analyzeBtn:"Analyze Message",
      analysisWaiting:"Your analysis will appear here.",
      analysisNote:"This is a local awareness check based on common words and signs. It is not a connected AI service or a definite judgment. Do not enter personal information.",
      analysisEmpty:"Enter the message text first.",
      analysisRisk:"Warning: The check found signs that may indicate a suspicious message:",
      analysisSafe:"No clear signs were found by this simple checker. This does not guarantee the message is safe. Always verify the source.",

      bullyingEyebrow:"Be Aware",
      bullyingTitle:"How Do You Respond to Cyberbullying?",
      bullyingIntro:"Choose the best response to this situation.",
      bullyingQuestion:"Someone repeatedly posts hurtful comments on your account. What should you do?",
      bullyingWrong1:"Reply with even harsher insults.",
      bullyingRight:"Save the evidence, block and report the account, and ask for help.",
      bullyingWrong2:"Publish their personal information for revenge.",
      correctFeedback:"Well done! Save the evidence, use block and report, and ask for help.",
      wrongFeedback:"This may make things worse. Choose a safe response and never retaliate or expose personal information.",

      privacyEyebrow:"Your Data Matters",
      privacyTitle:"Review Your Privacy Settings",
      privacyIntro:"Check the steps you follow to protect your accounts.",
      privacy1:"My accounts have appropriate privacy settings.",
      privacy2:"I review app permissions.",
      privacy3:"I do not share my location with strangers.",
      privacy4:"I never share my passwords.",
      privacy5:"I think before posting photos and information.",
      privacyProgress:"Privacy checklist",
      privacyMessageLow:"There are more steps you can take to protect your privacy.",
      privacyMessageHigh:"Great! You are following many important privacy practices.",

      quizEyebrow:"Test Your Knowledge",
      quizTitle:"Digital Safety Quiz",
      quizIntro:"Answer the questions and see how well you understand digital safety.",
      quizStartTitle:"Are You Ready for the Quiz?",
      quizStartText:"The quiz contains five short questions.",
      startBtn:"Start Quiz",
      scoreLabel:"Score:",
      nextQuestion:"Next Question",
      quizFinished:"Quiz Completed!",
      yourScore:"Your score:",
      retryBtn:"Try Again",
      quizExcellent:"Excellent! You have a good understanding of digital safety.",
      quizGood:"Good effort! Review the information and try again.",
      quizTry:"Keep learning and practicing to improve your digital safety knowledge.",
      questionWord:"Question",
      ofWord:"of",
      quizCorrect:"Correct answer!",
      quizWrong:"That is not correct. Review the information and learn from it.",

      kidsEyebrow:"A Safe Space for Kids",
      kidsTitle:"Learn to Stay Safe Online",
      kidsIntro:"Choose the safe response to this situation.",
      kidsQuestion:"A stranger asks you for your home address. What should you do?",
      kidsWrong:"Send them the address.",
      kidsRight:"Do not share any information and tell a trusted adult.",
      kidsCorrect:"Correct! Never share personal information with strangers. Tell a trusted adult.",
      kidsIncorrect:"Do not share your address or personal information with someone you do not know.",

      scenarioEyebrow:"Think Before You Act",
      scenarioTitle:"The Safe Decision Game",
      scenarioQuestion:"A stranger asks you for your photos and home address. What should you do?",
      scenarioWrong:"Send them the information.",
      scenarioRight:"Do not send it, block the account, and tell someone you trust.",
      scenarioCorrect:"Safe decision! Do not share your information with strangers. Ask for help when needed.",
      scenarioIncorrect:"That is not a safe choice. Do not send photos or your address to a stranger.",

      helpEyebrow:"You Are Not Alone",
      helpTitle:"What Should You Do If Something Goes Wrong?",
      helpIntro:"Follow these general steps if you face threats, bullying, or a scam attempt.",
      help1Title:"Save the Evidence",
      help1Text:"Keep copies of messages or screenshots without reposting them.",
      help2Title:"Stop Contact",
      help2Text:"Use the block and report features on the platform.",
      help3Title:"Ask for Help",
      help3Text:"Talk to a trusted adult or an appropriate support service when needed.",

      certificateEyebrow:"A Step Toward Awareness",
      certificateTitle:"Learning Completion Certificate",
      certificateIntro:"Enter your name to create a certificate after exploring the platform.",
      namePlaceholder:"Enter your name",
      certificateBtn:"Create Certificate",
      certificateEmpty:"Please enter your name first.",
      certificateReady:"Your certificate is ready. You can print it or save it as a PDF.",
      certificateHeading:"Certificate of Appreciation",
      certificateLine:"AMANAK Online certifies that",
      certificateLine2:"has explored the digital safety awareness content.",
      certificateFooter:"Your protection starts with awareness",

      footerText:"AMANAK Online — Your protection starts with awareness.",
      rights:"All rights reserved.",

      phishingScenarios:[
        {
          title:"An Unexpected Prize",
          text:"You receive a message saying you won a prize. It asks you to click a link and enter your details.",
          options:[
            "Click the link immediately.",
            "Verify through the official source and do not share details.",
            "Send your password to confirm."
          ],
          correct:1
        },
        {
          title:"A Link From a Stranger",
          text:"An unknown account sends you a strange link and asks you to sign in.",
          options:[
            "Open it and enter my details.",
            "Forward it to my friends.",
            "Do not open it. Check the official website."
          ],
          correct:2
        },
        {
          title:"A Verification Code Request",
          text:"Someone calls and asks you to tell them the verification code sent to your phone.",
          options:[
            "Give them the code.",
            "Never share the code with anyone.",
            "Post the code in a group."
          ],
          correct:1
        }
      ],

      quizQuestions:[
        {
          q:"What should you do when you receive an unknown link?",
          a:["Open it immediately","Check its source before opening it","Send your details"],
          c:1
        },
        {
          q:"Should you share your password with friends?",
          a:["Yes","Only in messages","No, keep it private"],
          c:2
        },
        {
          q:"What should you do if you experience cyberbullying?",
          a:["Take revenge","Save evidence, report it, and ask for help","Publish the person's details"],
          c:1
        },
        {
          q:"What is the benefit of two-factor authentication?",
          a:["It adds another layer of account protection","It removes your password","It shares your account"],
          c:0
        },
        {
          q:"Is it safe to publish your home address publicly?",
          a:["Always","No, protect your personal information","Only with strangers"],
          c:1
        }
      ]
    }
  };

  let currentLang = localStorage.getItem("amanakLanguage") || "ar";
  let quizIndex = 0;
  let quizScore = 0;
  let quizAnswered = false;
  let phishingIndex = 0;

  function t(key) {
    return translations[currentLang][key] ?? key;
  }

  // LANGUAGE
  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("amanakLanguage", lang);

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    $("#langBtn").textContent = lang === "ar" ? "EN" : "AR";

    $$("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;

      if (translations[lang][key] !== undefined) {
        element.textContent = translations[lang][key];
      }
    });

    $$("[data-i18n-placeholder]").forEach((element) => {
      const key = element.dataset.i18nPlaceholder;

      if (translations[lang][key] !== undefined) {
        element.placeholder = translations[lang][key];
      }
    });

    $("#togglePassword").textContent =
      $("#passwordInput").type === "password"
        ? t("showPassword")
        : t("hidePassword");

    updatePasswordResult();
    updatePrivacy();
    updateChecklist();
    renderPhishing();

    // إصلاح تحديث السؤال عند تغيير اللغة أثناء الاختبار
    if (!$("#quizArea").hidden) {
      renderQuizQuestion();
    }
  }

  $("#langBtn").addEventListener("click", () => {
    applyLanguage(currentLang === "ar" ? "en" : "ar");
  });

  // MOBILE NAVIGATION
  const menuBtn = $("#menuBtn");
  const mainNav = $("#mainNav");

  menuBtn.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  $$("#mainNav a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  // SCROLL PROGRESS AND ACTIVE NAVIGATION
  function updateScroll() {
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;

    const percent =
      maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;

    $("#scrollProgress").style.width = `${percent}%`;

    let currentSection = "home";

    $$("main section[id]").forEach((section) => {
      if (window.scrollY >= section.offsetTop - 160) {
        currentSection = section.id;
      }
    });

    $$("#mainNav a").forEach((link) => {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === `#${currentSection}`
      );
    });
  }

  window.addEventListener("scroll", updateScroll);
  updateScroll();

  // TOAST
  let toastTimer;

  function showToast(message) {
    const toast = $("#toast");

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2600);
  }

  // PASSWORD CHECKER
  function getPasswordStatus(value) {
    if (!value) {
      return {
        score: 0,
        message: t("passwordWaiting")
      };
    }

    let score = 0;

    if (value.length >= 8) score++;
    if (value.length >= 12) score++;
    if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score++;
    if (/\d/.test(value)) score++;
    if (/[^A-Za-z0-9]/.test(value)) score++;

    if (score <= 2) {
      return {
        score: 25 + score * 10,
        message: t("passwordWeak")
      };
    }

    if (score <= 3) {
      return {
        score: 65,
        message: t("passwordMedium")
      };
    }

    return {
      score: 100,
      message: t("passwordStrong")
    };
  }

  function updatePasswordResult() {
    const result = getPasswordStatus($("#passwordInput").value);

    $("#strengthBar").style.width = `${result.score}%`;
    $("#passwordResult").textContent = result.message;
  }

  $("#passwordInput").addEventListener("input", updatePasswordResult);

  $("#togglePassword").addEventListener("click", () => {
    const input = $("#passwordInput");

    input.type =
      input.type === "password" ? "text" : "password";

    $("#togglePassword").textContent =
      input.type === "password"
        ? t("showPassword")
        : t("hidePassword");
  });

  // SAFETY CHECKLIST
  function updateChecklist() {
    const checks = $$(".safety-check");
    const done = checks.filter((check) => check.checked).length;

    const percent = Math.round((done / checks.length) * 100);

    $("#checkPercent").textContent = `${percent}%`;
    $("#checkBar").style.width = `${percent}%`;
  }

  $$(".safety-check").forEach((check) => {
    check.addEventListener("change", updateChecklist);
  });

  // PRIVACY CHECKLIST
  function updatePrivacy() {
    const checks = $$(".privacy-check");
    const done = checks.filter((check) => check.checked).length;

    const percent = Math.round((done / checks.length) * 100);

    $("#privacyPercent").textContent = `${percent}%`;
    $("#privacyBar").style.width = `${percent}%`;

    $("#privacyMessage").textContent =
      percent >= 60
        ? t("privacyMessageHigh")
        : t("privacyMessageLow");
  }

  $$(".privacy-check").forEach((check) => {
    check.addEventListener("change", updatePrivacy);
  });

  // PHISHING SIMULATOR
  function renderPhishing() {
    const scenarios = t("phishingScenarios");
    const scenario = scenarios[phishingIndex % scenarios.length];

    $("#phishingTitle").textContent = scenario.title;
    $("#phishingText").textContent = scenario.text;

    $("#phishingFeedback").textContent = "";
    $("#phishingFeedback").className = "feedback";

    $("#phishingOptions").replaceChildren();

    scenario.options.forEach((option, index) => {
      const button = document.createElement("button");

      button.type = "button";
      button.className = "option-btn";
      button.textContent = option;

      button.addEventListener("click", () => {
        if ($("#phishingOptions").dataset.answered === "true") {
          return;
        }

        $("#phishingOptions").dataset.answered = "true";

        const correct = index === scenario.correct;

        button.classList.add(
          correct ? "correct" : "incorrect"
        );

        $("#phishingFeedback").textContent =
          correct ? t("phishingCorrect") : t("phishingWrong");

        $("#phishingFeedback").classList.add(
          correct ? "success" : "error"
        );

        $$("#phishingOptions button").forEach((item) => {
          item.disabled = true;

          if (scenario.options.indexOf(item.textContent) === scenario.correct) {
            item.classList.add("correct");
          }
        });
      });

      $("#phishingOptions").append(button);
    });

    $("#phishingOptions").dataset.answered = "false";
  }

  $("#nextPhishing").addEventListener("click", () => {
    phishingIndex++;
    renderPhishing();
  });

  // SUSPICIOUS MESSAGE CHECKER
  $("#analyzeMessage").addEventListener("click", () => {
    const message = $("#messageAnalyzer").value.trim();
    const output = $("#analysisResult");

    if (!message) {
      output.textContent = t("analysisEmpty");
      return;
    }

    const patterns = currentLang === "ar"
      ? [
          "اربح",
          "جائزة",
          "اضغط",
          "رابط",
          "كلمة المرور",
          "بياناتك",
          "حسابك",
          "بشكل عاجل",
          "تحويل",
          "رمز التحقق"
        ]
      : [
          "win",
          "prize",
          "click",
          "link",
          "password",
          "verify",
          "account",
          "urgent",
          "payment",
          "verification code"
        ];

    const found = patterns.filter((word) =>
      message.toLowerCase().includes(word.toLowerCase())
    );

    if (found.length) {
      output.textContent =
        `${t("analysisRisk")}\n• ${found.join("\n• ")}`;
    } else {
      output.textContent = t("analysisSafe");
    }
  });

  // REUSABLE CHOICE GROUPS
  function setupChoiceGroup(
    containerSelector,
    feedbackSelector,
    correctText,
    wrongText,
    mode = "correct"
  ) {
    const container = $(containerSelector);

    if (!container) return;

    container.addEventListener("click", (event) => {
      const button = event.target.closest("button");

      if (!button || button.disabled) return;

      const buttons = [
        ...container.querySelectorAll("button")
      ];

      if (buttons.some((item) => item.disabled)) return;

      const correct = mode === "kid"
        ? button.dataset.kid === "right"
        : button.dataset.correct === "true";

      buttons.forEach((item) => {
        item.disabled = true;

        if (
          (mode === "kid" && item.dataset.kid === "right") ||
          (mode !== "kid" && item.dataset.correct === "true")
        ) {
          item.classList.add("correct");
        }
      });

      if (!correct) {
        button.classList.add("incorrect");
      }

      const feedback = $(feedbackSelector);

      feedback.textContent =
        correct ? correctText() : wrongText();

      feedback.className =
        `feedback ${correct ? "success" : "error"}`;
    });
  }

  setupChoiceGroup(
    "#bullyingOptions",
    "#bullyingFeedback",
    () => t("correctFeedback"),
    () => t("wrongFeedback")
  );

  setupChoiceGroup(
    "#scenarioOptions",
    "#scenarioFeedback",
    () => t("scenarioCorrect"),
    () => t("scenarioIncorrect")
  );

  setupChoiceGroup(
    "#kids .options-list",
    "#kidsFeedback",
    () => t("kidsCorrect"),
    () => t("kidsIncorrect"),
    "kid"
  );

  // QUIZ
  function renderQuizQuestion() {
    const questions = t("quizQuestions");
    const question = questions[quizIndex];

    $("#quizCounter").textContent =
      `${t("questionWord")} ${quizIndex + 1} ${t("ofWord")} ${questions.length}`;

    $("#quizScore").textContent = quizScore;

    $("#quizProgressBar").style.width =
      `${(quizIndex / questions.length) * 100}%`;

    $("#quizQuestion").textContent = question.q;

    $("#quizFeedback").textContent = "";
    $("#quizFeedback").className = "feedback";

    $("#nextQuestion").disabled = true;

    quizAnswered = false;

    const options = $("#quizOptions");
    options.replaceChildren();

    question.a.forEach((answer, index) => {
      const button = document.createElement("button");

      button.type = "button";
      button.className = "option-btn";
      button.textContent = answer;

      button.addEventListener("click", () => {
        if (quizAnswered) return;

        quizAnswered = true;

        const correct = index === question.c;

        if (correct) {
          quizScore++;
        }

        [...options.children].forEach((item, itemIndex) => {
          item.disabled = true;

          if (itemIndex === question.c) {
            item.classList.add("correct");
          }
        });

        if (!correct) {
          button.classList.add("incorrect");
        }

        $("#quizScore").textContent = quizScore;

        $("#quizFeedback").textContent =
          correct ? t("quizCorrect") : t("quizWrong");

        $("#quizFeedback").className =
          `feedback ${correct ? "success" : "error"}`;

        $("#nextQuestion").disabled = false;
      });

      options.append(button);
    });
  }

  function finishQuiz() {
    $("#quizArea").hidden = true;
    $("#quizResult").hidden = false;

    $("#finalScore").textContent =
      `${quizScore} / ${t("quizQuestions").length}`;

    const ratio = quizScore / t("quizQuestions").length;

    $("#resultMessage").textContent =
      ratio >= .8
        ? t("quizExcellent")
        : ratio >= .6
          ? t("quizGood")
          : t("quizTry");
  }

  $("#startQuiz").addEventListener("click", () => {
    quizIndex = 0;
    quizScore = 0;

    $("#quizStart").hidden = true;
    $("#quizResult").hidden = true;
    $("#quizArea").hidden = false;

    renderQuizQuestion();
  });

  $("#nextQuestion").addEventListener("click", () => {
    if (!quizAnswered) return;

    quizIndex++;

    if (quizIndex >= t("quizQuestions").length) {
      finishQuiz();
    } else {
      renderQuizQuestion();
    }
  });

  $("#restartQuiz").addEventListener("click", () => {
    quizIndex = 0;
    quizScore = 0;

    $("#quizResult").hidden = true;
    $("#quizArea").hidden = false;

    renderQuizQuestion();
  });

  // CERTIFICATE
  $("#certificateBtn").addEventListener("click", () => {
    const name = $("#studentName").value.trim();
    const message = $("#certificateMessage");

    if (!name) {
      message.textContent = t("certificateEmpty");
      message.className = "feedback error";
      return;
    }

    const printWindow = window.open("", "_blank");

    if (!printWindow) {
      message.textContent = currentLang === "ar"
        ? "يرجى السماح بفتح نافذة الشهادة من المتصفح."
        : "Please allow the browser to open the certificate window.";

      message.className = "feedback error";
      return;
    }

    const certificate = document.createElement("div");
    certificate.className = "certificate";

    const heading = document.createElement("h1");
    heading.textContent = t("certificateHeading");

    const line = document.createElement("p");
    line.textContent = t("certificateLine");

    const student = document.createElement("h2");
    student.textContent = name;

    const line2 = document.createElement("p");
    line2.textContent = t("certificateLine2");

    const footer = document.createElement("strong");
    footer.textContent = t("certificateFooter");

    certificate.append(
      heading,
      line,
      student,
      line2,
      footer
    );

    printWindow.document.open();

    printWindow.document.write(
      "<!DOCTYPE html><html><head><meta charset='UTF-8'><title>AMANAK Certificate</title>"
    );

    printWindow.document.write("<style>");

    printWindow.document.write(`
      body {
        margin: 0;
        padding: 35px;
        background: #eef4ff;
        font-family: Arial, sans-serif;
        display: grid;
        place-items: center;
        min-height: 90vh;
        color: #092044;
      }

      .certificate {
        box-sizing: border-box;
        width: 100%;
        max-width: 900px;
        min-height: 520px;
        padding: 65px 35px;
        border: 12px double #00aeca;
        text-align: center;
        background: white;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 24px;
      }

      h1 {
        font-size: 42px;
        color: #087eaa;
        margin: 0;
      }

      h2 {
        font-size: 38px;
        color: #075d9c;
        border-bottom: 2px solid #00aeca;
        padding: 10px 35px;
      }

      p {
        font-size: 22px;
        line-height: 1.7;
      }

      strong {
        font-size: 20px;
        color: #087eaa;
      }
    `);

    printWindow.document.write("</style></head><body></body></html>");

    printWindow.document.body.appendChild(certificate);
    printWindow.document.close();

    message.textContent = t("certificateReady");
    message.className = "feedback success";

    setTimeout(() => {
      printWindow.print();
    }, 400);
  });

  // YEAR
  $("#year").textContent = new Date().getFullYear();

  // START WEBSITE
  applyLanguage(currentLang);
  renderPhishing();
  updateChecklist();
  updatePrivacy();
});
