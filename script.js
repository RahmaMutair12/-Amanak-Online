/* =========================================
   AMANAK ONLINE - COMPLETE BILINGUAL SYSTEM
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];

  let currentLanguage = localStorage.getItem("amanakLanguage") || "ar";

  const STORAGE_KEY = "amanakCompetitionProgress";
  const PRIVACY_KEY = "amanakPrivacyChecklist";
  const SAFETY_KEY = "amanakSafetyChecklist";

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
        ...saved,
        badges: Array.isArray(saved.badges) ? saved.badges : []
      };
    }
  } catch (error) {
    console.warn("Could not load saved progress.");
  }

  /* =====================================
     TRANSLATIONS
  ===================================== */

  const translations = {

    ar: {
      navHome:"الرئيسية",
      navAbout:"عن المنصة",
      navServices:"الخدمات",
      navTools:"الأدوات",
      navAnalyzer:"محلل الرسائل",
      navBullying:"مكافحة التنمر",
      navPrivacy:"الخصوصية",
      navQuiz:"الاختبارات",
      navKids:"قسم الأطفال",
      navAchievements:"إنجازاتي",
      navStart:"ابدأ الآن",

      heroBadge:"معًا نحو عالم رقمي آمن",
      heroTitle:'عالمك الرقمي<br>يستحق <span class="gradient-text">حماية أقوى</span>',
      heroDescription:"أمانك أونلاين منصة تفاعلية تساعدك على اكتشاف مخاطر الإنترنت، ومكافحة التنمر الإلكتروني، وحماية بياناتك، والتعامل بوعي مع العالم الرقمي.",
      heroServices:"اكتشف خدماتنا",
      heroMore:"معرفة المزيد",
      stat1Title:"حماية أفضل",
      stat1Text:"لبياناتك وهويتك",
      stat2Title:"أدوات ذكية",
      stat2Text:"للتوعية والتحليل",
      stat3Title:"تعلّم تفاعلي",
      stat3Text:"خطوة بخطوة",
      heroPlaceholder:"حمايتك تبدأ بوعيك",

      aboutTag:"من نحن؟",
      aboutTitle:"الأمان الرقمي يبدأ بالمعرفة",
      aboutDescription:"أمانك أونلاين منصة تعليمية تفاعلية تهدف إلى نشر ثقافة الأمان الرقمي، ومساعدة المستخدمين على فهم التهديدات الإلكترونية والتعامل معها.",
      goalTitle:"هدفنا",
      goalText:"تقديم أدوات ومعلومات عملية تساعد على حماية الخصوصية والبيانات ومواجهة التنمر الإلكتروني.",
      visionTitle:"رؤيتنا",
      visionText:"مجتمع رقمي أكثر وعيًا وقدرة على استخدام التكنولوجيا بأمان واحترام.",
      methodTitle:"طريقتنا",
      methodText:"التعلم من خلال المحاكاة والاختبارات والأدوات التفاعلية والسيناريوهات الواقعية.",

      servicesTag:"ماذا نقدم؟",
      servicesTitle:"خدمات تساعدك على الحماية",
      service1Title:"حماية الخصوصية",
      service1Text:"تعلم حماية معلوماتك الشخصية وحساباتك.",
      service2Title:"كشف التصيد",
      service2Text:"تعرف على الرسائل والروابط المشبوهة.",
      service3Title:"مكافحة التنمر",
      service3Text:"تعلم كيف تتعامل مع التنمر الإلكتروني.",
      service4Title:"تعليم الأطفال",
      service4Text:"معلومات مبسطة وأنشطة تعليمية للأطفال.",
      discover:"اكتشف المزيد ←",

      toolsTag:"مختبر الأمان",
      toolsTitle:"أدواتك التفاعلية",
      passwordTitle:"مختبر كلمات المرور",
      passwordLabel:"أدخل كلمة مرور تجريبية",
      passwordInitial:"أدخل كلمة مرور لتقييمها",
      passwordWarning:"لا تكتب كلمة مرورك الحقيقية، استخدم كلمة تجريبية فقط.",
      safetyTitle:"قائمة الأمان",
      safety1:"أستخدم كلمات مرور قوية.",
      safety2:"لا أشارك بياناتي مع الغرباء.",
      safety3:"أتحقق من الروابط قبل فتحها.",
      safety4:"أحدث التطبيقات ونظام التشغيل.",
      safety5:"أفعل المصادقة الثنائية.",

      phishingTitle:"محاكي اكتشاف التصيد",
      nextSituation:"الموقف التالي",

      aiTag:"المساعد الذكي",
      aiTitle:"محلل الرسائل المشبوهة",
      aiDescription:"تعرّف على علامات الخطر في الرسائل قبل التفاعل معها.",
      aiCardTitle:"افحص رسالة مشبوهة",
      aiInstructions:"اكتب نصًا تجريبيًا فقط. لا تضع كلمات مرور أو أرقام هواتف أو بيانات شخصية.",
      messagePlaceholder:"الصق نص الرسالة هنا...",
      analyzeButton:"تحليل الرسالة",
      analysisInitial:"ستظهر هنا مؤشرات الخطر بعد الفحص.",
      aiDisclaimer:"هذه النسخة تعرض فحصًا أوليًا قائمًا على مؤشرات نصية، وليست خدمة ذكاء اصطناعي متصلة.",

      bullyingTag:"معًا ضد التنمر",
      bullyingTitle:"مكافحة التنمر الإلكتروني",
      bullyingDescription:"التنمر الإلكتروني ليس مزاحًا. من حق كل شخص أن يشعر بالأمان والاحترام على الإنترنت.",
      bully1Title:"لا ترد بالإساءة",
      bully1Text:"حافظ على هدوئك، ولا تدخل في تبادل للتهديدات أو الإهانات.",
      bully2Title:"احتفظ بالأدلة",
      bully2Text:"احتفظ بما يثبت الإساءة بطريقة آمنة، ولا تنشره للآخرين.",
      bully3Title:"احظر وأبلغ",
      bully3Text:"استخدم أدوات الحظر والإبلاغ داخل المنصة، واطلب المساعدة من شخص موثوق.",
      bullyScenarioTitle:"موقف تفاعلي: ماذا ستفعل؟",
      bullyScenarioText:"شخص يرسل لك تعليقات جارحة بشكل متكرر على حسابك. ما التصرف الأنسب؟",
      bullyOption1:"أرد عليه بإهانات أقوى.",
      bullyOption2:"أحتفظ بالأدلة وأحظره وأبلغ عنه وأطلب المساعدة.",
      bullyOption3:"أنشر بياناته الشخصية للانتقام.",

      privacyTag:"مركز الحماية",
      privacyTitle:"مركز حماية الخصوصية",
      privacyDescription:"راجع عاداتك الرقمية وتأكد من اهتمامك بإعدادات حساباتك.",
      privacyChecklistTitle:"قائمة مراجعة الخصوصية",
      privacy1:"أراجع من يستطيع رؤية منشوراتي.",
      privacy2:"أراجع التطبيقات المتصلة بحساباتي.",
      privacy3:"أستخدم المصادقة الثنائية.",
      privacy4:"لا أشارك موقعي مع أشخاص غير موثوقين.",
      privacy5:"أراجع أذونات الكاميرا والميكروفون.",
      privacyInitial:"ابدأ مراجعة إعدادات الخصوصية.",

      quizTag:"تحدي المعرفة",
      quizTitle:"اختبر وعيك الرقمي",
      quizDescription:"أسئلة تعليمية تساعدك على اكتساب مهارات الأمان الرقمي.",
      quizStartTitle:"اختبار الوعي الرقمي",
      quizStartText:"خمسة أسئلة تتدرج في المستوى حسب تقدمك.",
      startQuiz:"ابدأ الاختبار",
      nextQuestion:"السؤال التالي",
      quizFinished:"انتهى الاختبار!",
      restartQuiz:"إعادة الاختبار",

      kidsTag:"عالم الصغار",
      kidsTitle:"قسم مخصص للأطفال",
      kidsDescription:"تعلم مبسط يساعد الأطفال على استخدام الإنترنت بطريقة أكثر أمانًا.",
      kids1Title:"بياناتي سرّي",
      kids1Text:"لا تشارك اسمك الكامل أو عنوانك أو كلمة مرورك مع الغرباء.",
      kids2Title:"اسأل قبل الضغط",
      kids2Text:"إذا وصلك رابط غريب، لا تفتحه قبل سؤال شخص بالغ تثق به.",
      kids3Title:"كن لطيفًا",
      kids3Text:"احترم الآخرين على الإنترنت، وأخبر شخصًا بالغًا إذا تعرضت للإزعاج.",
      kidsGameTitle:"لعبة القرار الآمن",
      kidsGameText:"شخص لا تعرفه يطلب منك صورتك وعنوانك. ماذا تفعل؟",
      kidsWrong:"أرسل له المعلومات.",
      kidsRight:"لا أرسلها وأخبر شخصًا بالغًا أثق به.",

      scenarioTag:"ماذا ستفعل؟",
      scenarioTitle:"اتخذ القرار الصحيح",
      scenarioQuestion:"وصلك رابط من شخص لا تعرفه ويطلب منك تسجيل الدخول إلى حسابك. ماذا تفعل؟",
      scenarioOption1:"أفتح الرابط وأسجل الدخول.",
      scenarioOption2:"أتجاهل الرابط وأتحقق من الموقع الرسمي.",
      scenarioOption3:"أرسل بياناتي للشخص ليتأكد منها.",

      emergencyTag:"مركز المساعدة",
      emergencyTitle:"ماذا تفعل في حالة الطوارئ؟",
      emergency1Title:"تم اختراق حسابك",
      emergency1a:"غيّر كلمة المرور من الموقع الرسمي.",
      emergency1b:"سجّل الخروج من الأجهزة غير المعروفة.",
      emergency1c:"فعّل المصادقة الثنائية.",
      emergency1d:"تواصل مع دعم الخدمة.",
      emergency2Title:"ضغطت على رابط مشبوه",
      emergency2a:"لا تدخل أي بيانات إضافية.",
      emergency2b:"أغلق الصفحة المشبوهة.",
      emergency2c:"غيّر كلمات المرور إذا أدخلتها.",
      emergency2d:"افحص جهازك بأداة حماية موثوقة.",

      achievementsTag:"رحلتك",
      achievementsTitle:"إنجازاتك في AMANAK",
      achievementsDescription:"يتم حفظ تقدمك على هذا الجهاز.",
      pointsLabel:"النقاط",
      testsLabel:"اختبارات مكتملة",
      badgesLabel:"الإنجازات",
      badgeFirst:"بداية آمنة",
      badgeExpert:"خبير الوعي",
      badgeHero:"بطل الأمان",

      certificateTitle:"شهادة الوعي الرقمي",
      certificateDescription:"أدخل اسمك للحصول على شهادة إتمام تعليمية.",
      namePlaceholder:"اكتب اسمك هنا",
      certificateButton:"إنشاء الشهادة",

      ctaTitle:"خليك واعي.. خليك في أمان",
      ctaText:"ابدأ رحلتك نحو استخدام أكثر أمانًا للتكنولوجيا.",
      ctaButton:"ابدأ رحلتك الآن",
      footerText:"معًا نحو عالم رقمي أكثر أمانًا ووعيًا.",
      backTop:"العودة للأعلى",

      passwordWeak:"ضعيفة",
      passwordMedium:"متوسطة",
      passwordGood:"جيدة",
      passwordStrong:"قوية",
      passwordVeryStrong:"قوية جدًا",
      passwordEmpty:"أدخل كلمة مرور لتقييمها",

      phishingCorrect:"إجابة صحيحة! أحسنت. لقد تعرفت على علامة من علامات التصيد.",
      phishingWrong:"ليست الإجابة الصحيحة. راجع الرسالة وابحث عن علامات الخطر.",
      bullyingCorrect:"إجابة صحيحة! الاحتفاظ بالأدلة والإبلاغ وطلب المساعدة تصرف مسؤول.",
      bullyingWrong:"الأفضل عدم الانتقام، والاحتفاظ بالأدلة وطلب المساعدة.",
      kidsCorrect:"أحسنت! لا تشارك معلوماتك الشخصية مع الغرباء، واطلب المساعدة من شخص بالغ تثق به.",
      kidsWrongFeedback:"هذه ليست خطوة آمنة. معلوماتك الشخصية يجب أن تبقى خاصة.",
      scenarioCorrect:"أحسنت! تحقق من الموقع الرسمي بنفسك ولا تستخدم روابط مجهولة.",
      scenarioWrong:"لا تسجل الدخول من خلال روابط مجهولة ولا تشارك بياناتك.",

      enterMessage:"اكتب رسالة أولًا لتحليلها.",
      messageTooLong:"النص طويل جدًا. أدخل نصًا أقصر.",
      noIndicators:"لم يتم العثور على مؤشرات واضحة من القواعد الحالية.",
      highRisk:"مؤشرات خطر مرتفعة",
      mediumRisk:"مؤشرات تستحق الانتباه",
      lowRisk:"مؤشرات محدودة في النص",
      highExplanation:"توجد عدة علامات تستدعي الحذر. لا تضغط على الروابط ولا تشارك أي بيانات.",
      mediumExplanation:"هناك بعض العلامات التي تحتاج إلى التحقق من مصدر الرسالة قبل التفاعل معها.",
      lowExplanation:"لم تظهر مؤشرات كثيرة في النص، لكن هذا لا يعني أن الرسالة آمنة.",
      analysisScore:"مؤشر التحليل",
      findings:"الملاحظات",
      advice:"النصيحة",
      adviceText:"تحقق من الجهة عبر موقعها الرسمي، ولا تشارك كلمات المرور أو رموز التحقق.",
      urlIndicator:"وجود رابط يحتاج إلى التحقق من مصدره",

      quizQuestion:"السؤال",
      quizOf:"من",
      quizPoints:"النقاط",
      correctAnswer:"إجابة صحيحة",
      wrongAnswer:"إجابة غير صحيحة",
      quizExcellent:"ممتاز! لديك وعي رقمي رائع.",
      quizGood:"أحسنت! لديك معرفة جيدة، واصل التعلم.",
      quizPractice:"بداية جيدة! راجع المعلومات وحاول مرة أخرى.",
      pointsEarned:"نقطة جديدة",
      quizComplete:"اكتمل الاختبار",
      quizCorrectCount:"إجابات صحيحة",

      enterName:"من فضلك اكتب اسمك أولًا.",
      certificateCreated:"تم إنشاء شهادتك بنجاح!",
      certificateBrand:"AMANAK ONLINE",
      certificateHeading:"شهادة الوعي الرقمي",
      certificateIntro:"تشهد منصة أمانك أونلاين بأن",
      certificateBody:"قد أكمل تجربة تعليمية توعوية في مجال الأمان الرقمي.",
      certificateFooter:"معًا نحو عالم رقمي أكثر أمانًا ووعيًا.",
      printCertificate:"طباعة الشهادة",
      certificateYear:"2026",

      privacyProgress:"تقدم الخصوصية",
      privacyComplete:"رائع! راجعت جميع عناصر الخصوصية.",
      privacyPartial:"استمر في مراجعة إعدادات الخصوصية.",
      safetyProgress:"تقدم قائمة الأمان",

      pointsToast:"نقطة تمت إضافتها إلى رصيدك!",
      achievementUnlocked:"إنجاز جديد تم فتحه!",
      phishingSample:"رسالة تجريبية: مبروك! لقد ربحت جائزة مجانية. اضغط على الرابط فورًا وأدخل كلمة المرور وبيانات حسابك لاستلام الجائزة.",
      showPassword:"إظهار كلمة المرور",
      hidePassword:"إخفاء كلمة المرور"
    },

    en: {
      navHome:"Home",
      navAbout:"About",
      navServices:"Services",
      navTools:"Tools",
      navAnalyzer:"Message Analyzer",
      navBullying:"Anti-Bullying",
      navPrivacy:"Privacy",
      navQuiz:"Quizzes",
      navKids:"Kids Zone",
      navAchievements:"Achievements",
      navStart:"Get Started",

      heroBadge:"Together for a Safer Digital World",
      heroTitle:'Your Digital World<br>Deserves <span class="gradient-text">Stronger Protection</span>',
      heroDescription:"AMANAK ONLINE is an interactive platform that helps you discover online risks, fight cyberbullying, protect your data, and use the digital world responsibly.",
      heroServices:"Explore Our Services",
      heroMore:"Learn More",
      stat1Title:"Better Protection",
      stat1Text:"For your data and identity",
      stat2Title:"Smart Tools",
      stat2Text:"For awareness and analysis",
      stat3Title:"Interactive Learning",
      stat3Text:"Step by step",
      heroPlaceholder:"Your protection starts with awareness",

      aboutTag:"Who Are We?",
      aboutTitle:"Digital Safety Starts with Knowledge",
      aboutDescription:"AMANAK ONLINE is an interactive educational platform that promotes digital safety awareness and helps users understand and respond to online threats.",
      goalTitle:"Our Goal",
      goalText:"Providing practical tools and information to protect privacy, secure data, and address cyberbullying.",
      visionTitle:"Our Vision",
      visionText:"A more aware digital community that uses technology safely and respectfully.",
      methodTitle:"Our Approach",
      methodText:"Learning through simulations, quizzes, interactive tools, and real-life scenarios.",

      servicesTag:"What We Offer",
      servicesTitle:"Services That Help Protect You",
      service1Title:"Privacy Protection",
      service1Text:"Learn how to protect your personal information and accounts.",
      service2Title:"Phishing Detection",
      service2Text:"Recognize suspicious messages and links.",
      service3Title:"Anti-Bullying",
      service3Text:"Learn how to deal with cyberbullying.",
      service4Title:"Kids Education",
      service4Text:"Simple information and educational activities for children.",
      discover:"Discover More →",

      toolsTag:"Safety Lab",
      toolsTitle:"Your Interactive Tools",
      passwordTitle:"Password Strength Lab",
      passwordLabel:"Enter a sample password",
      passwordInitial:"Enter a password to evaluate it",
      passwordWarning:"Never enter your real password. Use a sample password only.",
      safetyTitle:"Digital Safety Checklist",
      safety1:"I use strong passwords.",
      safety2:"I do not share personal data with strangers.",
      safety3:"I check links before opening them.",
      safety4:"I update apps and my operating system.",
      safety5:"I enable two-factor authentication.",

      phishingTitle:"Phishing Detection Simulator",
      nextSituation:"Next Scenario",

      aiTag:"Smart Assistant",
      aiTitle:"Suspicious Message Analyzer",
      aiDescription:"Learn to recognize warning signs in messages before interacting with them.",
      aiCardTitle:"Check a Suspicious Message",
      aiInstructions:"Enter sample text only. Do not include passwords, phone numbers, or personal information.",
      messagePlaceholder:"Paste the message text here...",
      analyzeButton:"Analyze Message",
      analysisInitial:"Warning signs will appear here after analysis.",
      aiDisclaimer:"This version performs a basic text-based indicator check. It is not connected to a live AI service.",

      bullyingTag:"Together Against Bullying",
      bullyingTitle:"Cyberbullying Prevention",
      bullyingDescription:"Cyberbullying is not a joke. Everyone deserves to feel safe and respected online.",
      bully1Title:"Do Not Respond with Abuse",
      bully1Text:"Stay calm and avoid exchanging threats or insults.",
      bully2Title:"Keep Evidence",
      bully2Text:"Keep evidence of abusive behavior safely and do not share it publicly.",
      bully3Title:"Block and Report",
      bully3Text:"Use the platform's blocking and reporting tools and ask a trusted person for help.",
      bullyScenarioTitle:"Interactive Scenario: What Would You Do?",
      bullyScenarioText:"Someone repeatedly posts hurtful comments on your account. What is the best response?",
      bullyOption1:"Reply with even stronger insults.",
      bullyOption2:"Keep evidence, block and report them, and ask for help.",
      bullyOption3:"Publish their personal information for revenge.",

      privacyTag:"Protection Center",
      privacyTitle:"Privacy Protection Center",
      privacyDescription:"Review your digital habits and make sure your account settings are secure.",
      privacyChecklistTitle:"Privacy Review Checklist",
      privacy1:"I review who can see my posts.",
      privacy2:"I review apps connected to my accounts.",
      privacy3:"I use two-factor authentication.",
      privacy4:"I do not share my location with untrusted people.",
      privacy5:"I review camera and microphone permissions.",
      privacyInitial:"Start reviewing your privacy settings.",

      quizTag:"Knowledge Challenge",
      quizTitle:"Test Your Digital Awareness",
      quizDescription:"Educational questions that help you build digital safety skills.",
      quizStartTitle:"Digital Awareness Quiz",
      quizStartText:"Five questions to test your digital safety knowledge.",
      startQuiz:"Start Quiz",
      nextQuestion:"Next Question",
      quizFinished:"Quiz Completed!",
      restartQuiz:"Try Again",

      kidsTag:"Kids Zone",
      kidsTitle:"A Section Designed for Kids",
      kidsDescription:"Simple learning activities that help children use the internet more safely.",
      kids1Title:"My Information Is Private",
      kids1Text:"Never share your full name, address, or password with strangers.",
      kids2Title:"Ask Before Clicking",
      kids2Text:"If you receive a strange link, do not open it before asking a trusted adult.",
      kids3Title:"Be Kind",
      kids3Text:"Respect others online and tell a trusted adult if someone bothers you.",
      kidsGameTitle:"Safe Decision Game",
      kidsGameText:"A stranger asks you for your photo and address. What should you do?",
      kidsWrong:"Send the information.",
      kidsRight:"Do not send it. Tell a trusted adult.",

      scenarioTag:"What Would You Do?",
      scenarioTitle:"Make the Right Decision",
      scenarioQuestion:"A stranger sends you a link and asks you to sign in to your account. What should you do?",
      scenarioOption1:"Open the link and sign in.",
      scenarioOption2:"Ignore the link and visit the official website yourself.",
      scenarioOption3:"Send my information to the person for verification.",

      emergencyTag:"Help Center",
      emergencyTitle:"What Should You Do in an Emergency?",
      emergency1Title:"Your Account Was Hacked",
      emergency1a:"Change your password through the official website.",
      emergency1b:"Sign out of unfamiliar devices.",
      emergency1c:"Enable two-factor authentication.",
      emergency1d:"Contact the service's support team.",
      emergency2Title:"You Clicked a Suspicious Link",
      emergency2a:"Do not enter any additional information.",
      emergency2b:"Close the suspicious page.",
      emergency2c:"Change passwords if you entered them.",
      emergency2d:"Scan your device with a trusted security tool.",

      achievementsTag:"Your Journey",
      achievementsTitle:"Your AMANAK Achievements",
      achievementsDescription:"Your progress is saved on this device.",
      pointsLabel:"Points",
      testsLabel:"Completed Quizzes",
      badgesLabel:"Achievements",
      badgeFirst:"Safe Start",
      badgeExpert:"Awareness Expert",
      badgeHero:"Safety Champion",

      certificateTitle:"Digital Awareness Certificate",
      certificateDescription:"Enter your name to create an educational completion certificate.",
      namePlaceholder:"Enter your name",
      certificateButton:"Create Certificate",

      ctaTitle:"Stay Aware. Stay Safe.",
      ctaText:"Start your journey toward safer use of technology.",
      ctaButton:"Start Your Journey",
      footerText:"Together for a safer and more aware digital world.",
      backTop:"Back to Top",

      passwordWeak:"Weak",
      passwordMedium:"Medium",
      passwordGood:"Good",
      passwordStrong:"Strong",
      passwordVeryStrong:"Very Strong",
      passwordEmpty:"Enter a password to evaluate it",

      phishingCorrect:"Correct! Well done. You identified a phishing warning sign.",
      phishingWrong:"Not quite. Review the message and look for warning signs.",
      bullyingCorrect:"Correct! Keeping evidence, reporting, and asking for help are responsible actions.",
      bullyingWrong:"Avoid revenge. Keep evidence and ask a trusted person for help.",
      kidsCorrect:"Well done! Never share personal information with strangers. Ask a trusted adult for help.",
      kidsWrongFeedback:"That is not a safe choice. Your personal information should remain private.",
      scenarioCorrect:"Well done! Visit the official website yourself instead of using unknown links.",
      scenarioWrong:"Do not sign in through unknown links or share your information.",

      enterMessage:"Enter a message before analyzing it.",
      messageTooLong:"The text is too long. Please enter a shorter message.",
      noIndicators:"No clear indicators were found using the current rules.",
      highRisk:"High-Risk Indicators",
      mediumRisk:"Indicators That Need Attention",
      lowRisk:"Few Indicators Found",
      highExplanation:"Several warning signs were detected. Do not click links or share any information.",
      mediumExplanation:"Some warning signs were found. Verify the sender before interacting with the message.",
      lowExplanation:"Few warning signs were detected, but this does not guarantee that the message is safe.",
      analysisScore:"Analysis Score",
      findings:"Findings",
      advice:"Advice",
      adviceText:"Verify the sender through the official website. Never share passwords or verification codes.",
      urlIndicator:"A link was found and its source should be checked",

      quizQuestion:"Question",
      quizOf:"of",
      quizPoints:"Points",
      correctAnswer:"Correct Answer",
      wrongAnswer:"Incorrect Answer",
      quizExcellent:"Excellent! You have great digital awareness.",
      quizGood:"Well done! You have good knowledge. Keep learning.",
      quizPractice:"A good start! Review the information and try again.",
      pointsEarned:"new points",
      quizComplete:"Quiz Completed",
      quizCorrectCount:"Correct Answers",

      enterName:"Please enter your name first.",
      certificateCreated:"Your certificate has been created successfully!",
      certificateBrand:"AMANAK ONLINE",
      certificateHeading:"Digital Awareness Certificate",
      certificateIntro:"AMANAK ONLINE certifies that",
      certificateBody:"has completed an educational digital safety awareness experience.",
      certificateFooter:"Together for a safer and more aware digital world.",
      printCertificate:"Print Certificate",
      certificateYear:"2026",

      privacyProgress:"Privacy Progress",
      privacyComplete:"Excellent! You reviewed all privacy checklist items.",
      privacyPartial:"Keep reviewing your privacy settings.",
      safetyProgress:"Safety Checklist Progress",

      pointsToast:"Points have been added to your score!",
      achievementUnlocked:"A new achievement has been unlocked!",
      phishingSample:"Sample message: Congratulations! You have won a free prize. Click the link immediately and enter your password and account details to claim your prize.",
      showPassword:"Show password",
      hidePassword:"Hide password"
    }
  };

  function t(key) {
    return translations[currentLanguage][key] || translations.ar[key] || key;
  }

  function applyTranslations() {
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";

    $$("[data-i18n]").forEach(element => {
      const key = element.dataset.i18n;
      if (translations[currentLanguage][key] !== undefined) {
        element.innerHTML = translations[currentLanguage][key];
      }
    });

    $$("[data-placeholder]").forEach(element => {
      const key = element.dataset.placeholder;
      if (translations[currentLanguage][key]) {
        element.placeholder = t(key);
      }
    });

    $("#langBtn").textContent = currentLanguage === "ar" ? "EN" : "AR";

    $("#menuBtn").setAttribute(
      "aria-label",
      currentLanguage === "ar" ? "فتح القائمة" : "Open menu"
    );

    document.title = currentLanguage === "ar"
      ? "أمانك أونلاين | AMANAK ONLINE"
      : "AMANAK ONLINE | Digital Safety";

    const metaDescription = document.querySelector('meta[name="description"]');

    metaDescription.content = currentLanguage === "ar"
      ? "أمانك أونلاين منصة تفاعلية للتوعية بالأمان الرقمي ومكافحة التنمر الإلكتروني وحماية الخصوصية."
      : "AMANAK ONLINE is an interactive platform for digital safety awareness, cyberbullying prevention, and privacy protection.";

    updatePasswordStrength();
    updateQuizDisplayLanguage();
    updateAchievements();
    updateChecklistProgress();
    updatePrivacyProgress();

    if ($("#analysisResult").dataset.hasResult !== "true") {
      $("#analysisResult").textContent = t("analysisInitial");
    }
  }

  $("#langBtn").addEventListener("click", () => {
    currentLanguage = currentLanguage === "ar" ? "en" : "ar";

    try {
      localStorage.setItem("amanakLanguage", currentLanguage);
    } catch (error) {}

    applyTranslations();
    renderPhishing();
    closeMenu();
  });

  /* =====================================
     TOAST
  ===================================== */

  let toastTimer;

  function showToast(message) {
    const toast = $("#toast");

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3000);
  }

  /* =====================================
     MOBILE MENU
  ===================================== */

  const menuBtn = $("#menuBtn");
  const mainNav = $("#mainNav");

  function closeMenu() {
    mainNav.classList.remove("show");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.innerHTML = '<i class="bi bi-list"></i>';
  }

  menuBtn.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("show");

    menuBtn.setAttribute("aria-expanded", String(isOpen));

    menuBtn.innerHTML = isOpen
      ? '<i class="bi bi-x-lg"></i>'
      : '<i class="bi bi-list"></i>';
  });

  $$("#mainNav a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", event => {
    if (!event.target.closest(".main-navbar")) {
      closeMenu();
    }
  });

  /* =====================================
     SCROLL PROGRESS AND ACTIVE NAV
  ===================================== */

  function handleScroll() {
    const scrollTop = window.scrollY;
    const documentHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const percentage = documentHeight > 0
      ? (scrollTop / documentHeight) * 100
      : 0;

    $("#scrollProgress").style.width = percentage + "%";

    const sections = $$("main section[id], header[id]");
    let current = "home";

    sections.forEach(section => {
      if (scrollTop >= section.offsetTop - 180) {
        current = section.id;
      }
    });

    $$("#mainNav a").forEach(link => {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === "#" + current
      );
    });
  }

  window.addEventListener("scroll", handleScroll);
  handleScroll();

  /* =====================================
     LOCAL PROGRESS AND ACHIEVEMENTS
  ===================================== */

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (error) {
      console.warn("Could not save progress.");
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
        element.classList.toggle("locked", !unlocked);
      }

      if (unlocked && !progress.badges.includes(id)) {
        progress.badges.push(id);
      }
    });

    $("#totalPoints").textContent = progress.points;
    $("#completedQuizzes").textContent = progress.tests;
    $("#badgeCount").textContent = progress.badges.length;
  }

  function addPoints(amount) {
    progress.points += amount;
    saveProgress();
    showToast(t("pointsToast"));
  }

  /* =====================================
     PASSWORD STRENGTH
  ===================================== */

  const passwordInput = $("#passwordInput");

  $("#togglePassword").addEventListener("click", () => {
    const hidden = passwordInput.type === "password";

    passwordInput.type = hidden ? "text" : "password";

    $("#togglePassword").innerHTML = hidden
      ? '<i class="bi bi-eye-slash"></i>'
      : '<i class="bi bi-eye"></i>';

    $("#togglePassword").setAttribute(
      "aria-label",
      hidden ? t("hidePassword") : t("showPassword")
    );
  });

  passwordInput.addEventListener("input", updatePasswordStrength);

  function updatePasswordStrength() {
    const value = passwordInput.value;

    if (!value) {
      $("#strengthBar").style.width = "0%";
      $("#passwordResult").textContent = t("passwordEmpty");
      return;
    }

    let score = 0;

    if (value.length >= 12) score++;
    if (/[A-Z]/.test(value)) score++;
    if (/[a-z]/.test(value)) score++;
    if (/[0-9]/.test(value)) score++;
    if (/[^A-Za-z0-9]/.test(value)) score++;

    const percentage = score * 20;

    $("#strengthBar").style.width = percentage + "%";

    const labels = [
      t("passwordWeak"),
      t("passwordWeak"),
      t("passwordMedium"),
      t("passwordGood"),
      t("passwordStrong"),
      t("passwordVeryStrong")
    ];

    $("#passwordResult").textContent = labels[score];
  }

  /* =====================================
     SAFETY CHECKLIST
  ===================================== */

  const safetyChecks = $$(".safety-check");

  try {
    const saved = JSON.parse(localStorage.getItem(SAFETY_KEY));

    if (Array.isArray(saved)) {
      safetyChecks.forEach((item, index) => {
        item.checked = saved[index] === true;
      });
    }
  } catch (error) {}

  function updateChecklistProgress() {
    const checked = safetyChecks.filter(item => item.checked).length;

    const percentage = safetyChecks.length
      ? Math.round(checked / safetyChecks.length * 100)
      : 0;

    $("#checkPercent").textContent = percentage + "%";
    $("#checkBar").style.width = percentage + "%";

    try {
      localStorage.setItem(
        SAFETY_KEY,
        JSON.stringify(safetyChecks.map(item => item.checked))
      );
    } catch (error) {}
  }

  safetyChecks.forEach(item => {
    item.addEventListener("change", updateChecklistProgress);
  });

  /* =====================================
     PRIVACY CHECKLIST
  ===================================== */

  const privacyChecks = $$(".privacy-check");

  try {
    const saved = JSON.parse(localStorage.getItem(PRIVACY_KEY));

    if (Array.isArray(saved)) {
      privacyChecks.forEach((item, index) => {
        item.checked = saved[index] === true;
      });
    }
  } catch (error) {}

  function updatePrivacyProgress() {
    const checked = privacyChecks.filter(item => item.checked).length;

    const percentage = privacyChecks.length
      ? Math.round(checked / privacyChecks.length * 100)
      : 0;

    $("#privacyPercent").textContent = percentage + "%";
    $("#privacyBar").style.width = percentage + "%";

    $("#privacyMessage").textContent =
      percentage === 100 ? t("privacyComplete") : t("privacyPartial");

    try {
      localStorage.setItem(
        PRIVACY_KEY,
        JSON.stringify(privacyChecks.map(item => item.checked))
      );
    } catch (error) {}
  }

  privacyChecks.forEach(item => {
    item.addEventListener("change", updatePrivacyProgress);
  });

  /* =====================================
     PHISHING SIMULATOR
  ===================================== */

  const phishingScenarios = [
    {
      titleAr:"رسالة جائزة مجانية",
      titleEn:"Free Prize Message",
      textAr:"مبروك! ربحت هاتفًا مجانيًا. اضغط على الرابط وأدخل بياناتك لاستلام الجائزة.",
      textEn:"Congratulations! You won a free phone. Click the link and enter your details to claim your prize.",
      optionsAr:["أضغط على الرابط فورًا","أتجاهل الرسالة وأتحقق من المصدر","أرسل بياناتي"],
      optionsEn:["Click the link immediately","Ignore the message and verify the source","Send my information"],
      correct:1
    },
    {
      titleAr:"رسالة من بنك",
      titleEn:"Bank Notification",
      textAr:"حسابك البنكي سيتم إيقافه. أدخل كلمة المرور ورقم البطاقة لتأكيد هويتك.",
      textEn:"Your bank account will be suspended. Enter your password and card number to verify your identity.",
      optionsAr:["أدخل البيانات بسرعة","أتحقق من خلال تطبيق البنك الرسمي","أرسل الرسالة لأصدقائي"],
      optionsEn:["Enter the information quickly","Verify through the official banking app","Forward the message to friends"],
      correct:1
    },
    {
      titleAr:"رابط من شخص مجهول",
      titleEn:"Unknown Sender Link",
      textAr:"شاهد صورتك هنا! افتح الرابط الآن.",
      textEn:"Look at your photo here! Open this link now.",
      optionsAr:["أفتح الرابط","أحذف الرسالة وأتحقق من المرسل","أدخل كلمة المرور"],
      optionsEn:["Open the link","Delete the message and verify the sender","Enter my password"],
      correct:1
    },
    {
      titleAr:"رسالة تطلب رمز التحقق",
      titleEn:"Verification Code Request",
      textAr:"أرسل لنا رمز التحقق الذي وصلك حتى نتمكن من مساعدتك.",
      textEn:"Send us the verification code you received so we can help you.",
      optionsAr:["أرسل الرمز","لا أشارك الرمز مع أي شخص","أنشر الرمز"],
      optionsEn:["Send the code","Never share the code with anyone","Publish the code"],
      correct:1
    }
  ];

  let phishingIndex = 0;
  let phishingAnswered = false;

  function renderPhishing() {
    const item = phishingScenarios[phishingIndex];

    $("#phishingHeading").textContent =
      currentLanguage === "ar" ? item.titleAr : item.titleEn;

    $("#phishingText").textContent =
      currentLanguage === "ar" ? item.textAr : item.textEn;

    $("#phishingFeedback").textContent = "";
    phishingAnswered = false;

    const options = currentLanguage === "ar"
      ? item.optionsAr
      : item.optionsEn;

    $("#phishingOptions").innerHTML = "";

    options.forEach((option, index) => {
      const button = document.createElement("button");

      button.className = "choice-btn";
      button.textContent = option;

      button.addEventListener("click", () => {
        if (phishingAnswered) return;

        phishingAnswered = true;

        const correct = index === item.correct;

        $$("#phishingOptions button").forEach((element, i) => {
          element.disabled = true;

          if (i === item.correct) element.classList.add("correct");
          if (i === index && !correct) element.classList.add("wrong");
        });

        $("#phishingFeedback").textContent = correct
          ? t("phishingCorrect")
          : t("phishingWrong");

        if (correct) addPoints(3);
      });

      $("#phishingOptions").appendChild(button);
    });
  }

  $("#nextPhishing").addEventListener("click", () => {
    phishingIndex = (phishingIndex + 1) % phishingScenarios.length;
    renderPhishing();
  });

  /* =====================================
     MESSAGE ANALYZER
  ===================================== */

  const indicators = [
    {
      nameAr:"وعود بجوائز مجانية",
      nameEn:"Free prize promises",
      words:["ربحت جائزة","مبروك","جائزة مجانية","فزت بجائزة","prize","winner","free gift"],
      weight:2
    },
    {
      nameAr:"طلب كلمات المرور أو بيانات الحساب",
      nameEn:"Password or account information request",
      words:["كلمة المرور","بيانات حسابك","بيانات الدخول","password","login details","passcode"],
      weight:4
    },
    {
      nameAr:"الضغط والاستعجال",
      nameEn:"Urgency or pressure",
      words:["فورًا","بسرعة","خلال دقائق","آخر فرصة","عاجل","immediately","urgent","right now"],
      weight:2
    },
    {
      nameAr:"طلب بيانات مالية",
      nameEn:"Financial information request",
      words:["رقم البطاقة","بيانات بنكية","الحساب البنكي","تحويل الأموال","bank details","credit card"],
      weight:4
    },
    {
      nameAr:"روابط غير واضحة",
      nameEn:"Unclear link instructions",
      words:["اضغط هنا","click here","افتح الرابط","رابط الاستلام","open this link"],
      weight:2
    },
    {
      nameAr:"انتحال جهة موثوقة",
      nameEn:"Impersonation of a trusted organization",
      words:["حسابك سيتم إغلاقه","تأكيد هويتك","تحديث بياناتك","verify your account","account suspended"],
      weight:3
    }
  ];

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&":"&amp;",
      "<":"&lt;",
      ">":"&gt;",
      '"':"&quot;",
      "'":"&#039;"
    })[char]);
  }

  $("#analyzeMessage").addEventListener("click", analyzeMessage);

  function analyzeMessage() {
    const message = $("#messageAnalyzer").value.trim();
    const result = $("#analysisResult");

    result.dataset.hasResult = "true";

    if (!message) {
      result.className = "analysis-result warning";
      result.textContent = t("enterMessage");
      return;
    }

    if (message.length > 5000) {
      result.className = "analysis-result warning";
      result.textContent = t("messageTooLong");
      return;
    }

    const lower = message.toLowerCase();

    let score = 0;
    const findings = [];

    indicators.forEach(item => {
      const found = item.words.some(word =>
        lower.includes(word.toLowerCase())
      );

      if (found) {
        score += item.weight;

        findings.push(
          currentLanguage === "ar" ? item.nameAr : item.nameEn
        );
      }
    });

    if (/https?:\/\/|www\./i.test(message)) {
      score += 1;
      findings.push(t("urlIndicator"));
    }

    score = Math.min(score, 10);

    let level;
    let explanation;
    let resultClass;

    if (score >= 7) {
      level = t("highRisk");
      explanation = t("highExplanation");
      resultClass = "warning";
    } else if (score >= 3) {
      level = t("mediumRisk");
      explanation = t("mediumExplanation");
      resultClass = "warning";
    } else {
      level = t("lowRisk");
      explanation = t("lowExplanation");
      resultClass = "safe";
    }

    const findingsHTML = findings.length
      ? findings.map(item => `<li>${escapeHTML(item)}</li>`).join("")
      : `<li>${t("noIndicators")}</li>`;

    result.className = "analysis-result " + resultClass;

    result.innerHTML = `
      <h4>${level}</h4>
      <p>${explanation}</p>
      <p><strong>${t("analysisScore")}: ${score}/10</strong></p>
      <br>
      <strong>${t("findings")}:</strong>
      <ul>${findingsHTML}</ul>
      <p style="margin-top:12px">
        <strong>${t("advice")}:</strong>
        ${t("adviceText")}
      </p>
      <small>${t("aiDisclaimer")}</small>
    `;

    addPoints(2);
  }

  /* =====================================
     BULLYING SCENARIO
  ===================================== */

  let bullyingAnswered = false;

  $$("#bullyingOptions button").forEach(button => {
    button.addEventListener("click", () => {
      if (bullyingAnswered) return;

      bullyingAnswered = true;

      const correct = button.dataset.correct === "true";

      $$("#bullyingOptions button").forEach(item => {
        item.disabled = true;

        if (item.dataset.correct === "true") {
          item.classList.add("correct");
        } else if (item === button) {
          item.classList.add("wrong");
        }
      });

      $("#bullyingFeedback").textContent = correct
        ? t("bullyingCorrect")
        : t("bullyingWrong");

      if (correct) addPoints(5);
    });
  });

  /* =====================================
     KIDS GAME
  ===================================== */

  let kidsAnswered = false;

  $$("[data-kid]").forEach(button => {
    button.addEventListener("click", () => {
      if (kidsAnswered) return;

      kidsAnswered = true;

      const correct = button.dataset.kid === "right";

      $$("[data-kid]").forEach(item => {
        item.disabled = true;

        if (item.dataset.kid === "right") {
          item.classList.add("correct");
        } else if (item === button) {
          item.classList.add("wrong");
        }
      });

      $("#kidsFeedback").textContent = correct
        ? t("kidsCorrect")
        : t("kidsWrongFeedback");

      if (correct) addPoints(3);
    });
  });

  /* =====================================
     GENERAL DECISION SCENARIO
  ===================================== */

  let scenarioAnswered = false;

  $$("#scenarioOptions button").forEach(button => {
    button.addEventListener("click", () => {
      if (scenarioAnswered) return;

      scenarioAnswered = true;

      const correct = button.dataset.correct === "true";

      $$("#scenarioOptions button").forEach(item => {
        item.disabled = true;

        if (item.dataset.correct === "true") {
          item.classList.add("correct");
        } else if (item === button) {
          item.classList.add("wrong");
        }
      });

      $("#scenarioFeedback").textContent = correct
        ? t("scenarioCorrect")
        : t("scenarioWrong");

      if (correct) addPoints(5);
    });
  });

  /* =====================================
     QUIZ DATABASE
  ===================================== */

  const questions = [
    {
      ar:{
        question:"ما أفضل طريقة لحماية حسابك؟",
        options:[
          "استخدام كلمة مرور قوية وفريدة",
          "مشاركة كلمة المرور مع الأصدقاء",
          "استخدام كلمة واحدة في كل المواقع"
        ],
        explanation:"كلمة المرور القوية والفريدة تقلل خطر الوصول غير المصرح به."
      },
      en:{
        question:"What is the best way to protect your account?",
        options:[
          "Use a strong and unique password",
          "Share your password with friends",
          "Use the same password everywhere"
        ],
        explanation:"A strong and unique password reduces the risk of unauthorized access."
      },
      correct:0
    },
    {
      ar:{
        question:"ماذا تفعل عند وصول رابط مجهول؟",
        options:[
          "أضغط عليه فورًا",
          "أتحقق من مصدره قبل فتحه",
          "أرسله إلى أصدقائي"
        ],
        explanation:"يجب التحقق من مصدر الرابط وعدم الاعتماد على الرسائل وحدها."
      },
      en:{
        question:"What should you do when you receive an unknown link?",
        options:[
          "Click it immediately",
          "Verify its source before opening it",
          "Forward it to friends"
        ],
        explanation:"Always verify the source of a link before opening it."
      },
      correct:1
    },
    {
      ar:{
        question:"ما المقصود بالمصادقة الثنائية؟",
        options:[
          "استخدام اسمين للحساب",
          "إضافة خطوة تحقق أخرى",
          "تغيير صورة الحساب"
        ],
        explanation:"المصادقة الثنائية تضيف طبقة حماية إضافية."
      },
      en:{
        question:"What does two-factor authentication mean?",
        options:[
          "Using two account names",
          "Adding another verification step",
          "Changing your profile picture"
        ],
        explanation:"Two-factor authentication adds another layer of account protection."
      },
      correct:1
    },
    {
      ar:{
        question:"ما التصرف الصحيح عند التعرض للتنمر الإلكتروني؟",
        options:[
          "الرد بالإساءة",
          "نشر بيانات الشخص",
          "حفظ الأدلة والإبلاغ وطلب المساعدة"
        ],
        explanation:"التوثيق والإبلاغ والاستعانة بشخص موثوق خطوات مسؤولة."
      },
      en:{
        question:"What should you do if you experience cyberbullying?",
        options:[
          "Respond with insults",
          "Publish the person's private information",
          "Save evidence, report it, and ask for help"
        ],
        explanation:"Saving evidence, reporting the behavior, and asking for help are responsible steps."
      },
      correct:2
    },
    {
      ar:{
        question:"لماذا يجب تحديث التطبيقات؟",
        options:[
          "لإصلاح الثغرات وتحسين الأمان",
          "لزيادة حجم الهاتف فقط",
          "لإبطاء الجهاز"
        ],
        explanation:"التحديثات تعالج مشكلات أمنية وتحسن حماية البرامج."
      },
      en:{
        question:"Why should you update your apps?",
        options:[
          "To fix vulnerabilities and improve security",
          "Only to increase phone storage",
          "To slow down your device"
        ],
        explanation:"Updates fix security issues and improve software protection."
      },
      correct:0
    },
    {
      ar:{
        question:"ما المعلومات التي لا ينبغي مشاركتها مع الغرباء؟",
        options:[
          "معلومات الطقس العامة",
          "كلمات المرور ورموز التحقق",
          "معلومات عامة منشورة"
        ],
        explanation:"كلمات المرور ورموز التحقق بيانات سرية لا يجب مشاركتها."
      },
      en:{
        question:"Which information should never be shared with strangers?",
        options:[
          "General weather information",
          "Passwords and verification codes",
          "Publicly available information"
        ],
        explanation:"Passwords and verification codes are private and must never be shared."
      },
      correct:1
    },
    {
      ar:{
        question:"كيف تتحقق من حساب يطلب بياناتك باسم مؤسسة؟",
        options:[
          "أرسل البيانات بسرعة",
          "أثق بالصورة والشعار فقط",
          "أتواصل مع المؤسسة من قناتها الرسمية"
        ],
        explanation:"استخدم وسائل الاتصال الرسمية المستقلة عن الرسالة."
      },
      en:{
        question:"How do you verify an account asking for your information?",
        options:[
          "Send the information quickly",
          "Trust its picture and logo",
          "Contact the organization through its official channel"
        ],
        explanation:"Use official contact channels independently of the message."
      },
      correct:2
    },
    {
      ar:{
        question:"ما التصرف المناسب مع تطبيق يطلب صلاحيات غير ضرورية؟",
        options:[
          "أراجع الصلاحيات وأرفض غير الضروري",
          "أمنحه جميع الصلاحيات",
          "أشارك بياناتي معه"
        ],
        explanation:"امنح التطبيقات أقل قدر من الصلاحيات اللازمة لوظيفتها."
      },
      en:{
        question:"What should you do if an app requests unnecessary permissions?",
        options:[
          "Review permissions and deny unnecessary ones",
          "Grant all permissions",
          "Share all my information"
        ],
        explanation:"Give apps only the permissions they need to function."
      },
      correct:0
    },
    {
      ar:{
        question:"ما أفضل تصرف عند رؤية محتوى مؤذٍ لشخص آخر؟",
        options:[
          "أعيد نشره",
          "أبلغ عنه وأتجنب المشاركة",
          "أشارك في السخرية"
        ],
        explanation:"عدم نشر المحتوى المؤذي والإبلاغ عنه يساعدان في الحد من الضرر."
      },
      en:{
        question:"What should you do when you see harmful content targeting someone?",
        options:[
          "Share it again",
          "Report it and avoid sharing it",
          "Join in mocking the person"
        ],
        explanation:"Avoiding and reporting harmful content helps reduce its spread."
      },
      correct:1
    },
    {
      ar:{
        question:"هل ظهور علامة القفل بجوار عنوان الموقع يضمن أمانه؟",
        options:[
          "نعم دائمًا",
          "نعم إذا كان الموقع مشهورًا",
          "لا، يجب التحقق من الموقع ومصداقيته أيضًا"
        ],
        explanation:"الاتصال المشفر لا يثبت وحده أن الجهة أو الموقع موثوق."
      },
      en:{
        question:"Does the lock icon next to a website address guarantee that it is safe?",
        options:[
          "Yes, always",
          "Yes, if the website is popular",
          "No, you must also verify the website's legitimacy"
        ],
        explanation:"An encrypted connection alone does not prove that a website is trustworthy."
      },
      correct:2
    }
  ];

  let quizQuestions = [];
  let currentQuestion = 0;
  let quizScore = 0;
  let answered = false;
  let quizFinished = false;

  function updateQuizDisplayLanguage() {
    if ($("#quizArea").classList.contains("d-none") || quizFinished) return;
    renderQuestion();
  }

  $("#startQuiz").addEventListener("click", startQuiz);
  $("#restartQuiz").addEventListener("click", startQuiz);

  function startQuiz() {
    quizQuestions = [...questions]
      .sort(() => Math.random() - 0.5)
      .slice(0, 5);

    currentQuestion = 0;
    quizScore = 0;
    answered = false;
    quizFinished = false;

    $("#quizStart").classList.add("d-none");
    $("#quizResult").classList.add("d-none");
    $("#quizArea").classList.remove("d-none");

    renderQuestion();
  }

  function renderQuestion() {
    if (currentQuestion >= quizQuestions.length) {
      showQuizResult();
      return;
    }

    const item = quizQuestions[currentQuestion];
    const data = item[currentLanguage];

    $("#quizCounter").textContent =
      `${t("quizQuestion")} ${currentQuestion + 1} ${t("quizOf")} ${quizQuestions.length}`;

    $("#quizScore").textContent = quizScore;

    $("#quizProgressBar").style.width =
      (currentQuestion / quizQuestions.length * 100) + "%";

    $("#quizQuestion").textContent = data.question;
    $("#quizFeedback").textContent = "";
    $("#nextQuestion").disabled = true;

    $("#quizOptions").innerHTML = "";

    data.options.forEach((option, index) => {
      const button = document.createElement("button");

      button.className = "choice-btn";
      button.textContent = option;

      button.addEventListener("click", () => answerQuestion(index));

      $("#quizOptions").appendChild(button);
    });

    answered = false;
  }

  function answerQuestion(selectedIndex) {
    if (answered) return;

    answered = true;

    const item = quizQuestions[currentQuestion];
    const data = item[currentLanguage];
    const correct = selectedIndex === item.correct;

    if (correct) quizScore++;

    $$("#quizOptions button").forEach((button, index) => {
      button.disabled = true;

      if (index === item.correct) {
        button.classList.add("correct");
      } else if (index === selectedIndex) {
        button.classList.add("wrong");
      }
    });

    $("#quizFeedback").textContent =
      (correct ? t("correctAnswer") : t("wrongAnswer")) +
      " — " + data.explanation;

    $("#quizScore").textContent = quizScore;
    $("#nextQuestion").disabled = false;
  }

  $("#nextQuestion").addEventListener("click", () => {
    if (!answered) return;

    currentQuestion++;

    if (currentQuestion >= quizQuestions.length) {
      showQuizResult();
    } else {
      renderQuestion();
    }
  });

  function showQuizResult() {
    quizFinished = true;

    const percentage = Math.round(quizScore / quizQuestions.length * 100);
    const pointsEarned = quizScore * 10;

    progress.tests++;
    progress.points += pointsEarned;
    progress.bestScore = Math.max(progress.bestScore, percentage);

    saveProgress();

    $("#quizArea").classList.add("d-none");
    $("#quizResult").classList.remove("d-none");

    $("#finalScore").textContent = quizScore;
    $("#quizProgressBar").style.width = "100%";

    let message;

    if (percentage >= 80) {
      message = t("quizExcellent");
    } else if (percentage >= 60) {
      message = t("quizGood");
    } else {
      message = t("quizPractice");
    }

    $("#resultMessage").textContent =
      `${message} ${t("quizCorrectCount")}: ${quizScore}/5. ${pointsEarned} ${t("pointsEarned")}.`;

    $("#achievements").scrollIntoView({
      behavior:"smooth",
      block:"start"
    });
  }

  /* =====================================
     CERTIFICATE GENERATOR
  ===================================== */

  $("#certificateBtn").addEventListener("click", createCertificate);

  function createCertificate() {
    const name = $("#studentName").value.trim();

    if (!name) {
      $("#certificateMessage").textContent = t("enterName");
      return;
    }

    const safeName = escapeHTML(name);

    $("#certificateMessage").textContent = t("certificateCreated");

    $("#certificateArea").innerHTML = `
      <div class="certificate">
        <p class="certificate-brand">${t("certificateBrand")}</p>
        <h2>${t("certificateHeading")}</h2>
        <p>${t("certificateIntro")}</p>
        <strong class="certificate-name">${safeName}</strong>
        <p>${t("certificateBody")}</p>
        <p>${t("certificateFooter")}</p>
        <p>${t("certificateBrand")} | ${t("certificateYear")}</p>
      </div>

      <button class="btn-primary-custom" id="printCertificate" type="button">
        <i class="bi bi-printer"></i>
        ${t("printCertificate")}
      </button>
    `;

    $("#printCertificate").addEventListener("click", () => {
      window.print();
    });
  }

  /* =====================================
     INITIALIZATION
  ===================================== */

  applyTranslations();
  updateChecklistProgress();
  updatePrivacyProgress();
  updateAchievements();
  renderPhishing();

});
