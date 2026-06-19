const StartBtn = document.getElementById("StartBtn");
const container = document.querySelector(".container");
const quizScreen = document.getElementById("quiz-screen");
let totalPoints = 0;
let currentQuestionIndex = 0;

const questions = [
    {
        question: "لو معاك يوم اجازه كامل بدون اي التزامات، هتعمل ايه؟",
        options: [
            { text: "العب او اتفرج علي حاجه طول اليوم", points: 1 },
            { text: "اخرج مع اصحابي", points: 2 },
            { text: "اعمل مزيج بين الراحه وانجاز حاجه مفيده", points: 3 },
            { text: "اخطط لاهدافي او اتعلم حاجه جديده", points: 4 }
        ]
    },
    {
        question: "لو حد غلط في حقك، هتعمل ايه؟",
        options: [
            { text: "رد عليه فورا بغضب", points: 1 },
            { text: "اتجنب الكلام معاه", points: 2 },
            { text: "اهدأ شويه ثم اتكلم معاه", points: 3 },
            { text: "احاول افهم السبب قبل ما احكم", points: 4 }
        ]
    },
    {
        question: "لو استلمت مبلغ مالي غير متوقع، هتعمل بيه ايه؟",
        options: [
            { text: "اصرفه علي حاجات ممتعه", points: 1 },
            { text: "اشتري شى كنت محتاجه", points: 2 },
            { text: "اوفر جزء واصرف جزء", points: 3 },
            { text: "اخطط للاستفاده منه علي المدى البعيد", points: 4 }
        ]
    },
    {
        question: "لما تواجه مشكله صعبه,اي اول رد فعل بتعمله؟",
        options: [
            { text: "التوتر والقلق", points: 1 },
            { text: "طلب المساعده من حد فورا", points: 2 },
            { text: "التفكير في حلول سريعة", points: 3 },
            { text: "تحليل المشكله من كل الجوانب", points: 4 }
        ]
    },
    {
        question: "لو عندك هدف كبير ازاي هتتعامل معاه؟",
        options: [
            { text: "ابدأ بحماس ثم اشوف اي اللي هيحصل", points: 1 },
            { text: "اتجاهل الهدف لحد ما ييجي وقت مناسب", points: 2 },
            { text: "اخطط لتنفيذ الهدف تدريجيًا", points: 3 },
            { text: "اقسمه لمهام صغيرة واعمل جدول زمني", points: 4 }
        ]
    },
    {
        question: "اثناء نقاش مع حد، لو حصل اختلاف في الرأي، هتعمل ايه؟",
        options: [
            { text: "اتمسك برأيي لأني واثق منه", points: 1 },
            { text: "احاول اقنعه برأيي بالعافية", points: 2 },
            { text: "احاول افهم سبب اختلاف الرأي وهدوء", points: 3 },
            { text: "استمع جيدا وقد اغير رأيي لو اقتنعت", points: 4 }
        ]
    },
    {
        question: "لو فشلت في تحقيق هدف مهم، هتعمل ايه؟",
        options: [
            { text: "الوم الظروف او الناس التانيه", points: 1 },
            { text: "اشعر بالاحباط وابتعد عن المحاولة", points: 2 },
            { text: "احاول اعادة المحاولة بنفس الطريقة", points: 3 },
            { text: "اتعلم من الخسارة واحاول تحسين نفسي", points: 4 }
        ]
    },
    {
        question: "اي جمله اقرب ليك؟",
        options: [
            { text: "اعيش اللحظه وامرح ولا اهتم بالغد", points: 1 },
            { text: "افكر في الغد احيانا حين يقترب", points: 2 },
            { text: "اهتم بالحاضر والمستقبل بتوازن", points: 3 },
            { text: "افكر دايما في تأثير قراراتي بعيدة المدى", points: 4 }
        ]
    },
    {
        question: "لو عندك وقت فراغ قصير، هتعمل ايه؟",
        options: [
            { text: "اضيعها علي السوشيال ميديا", points: 1 },
            { text: "ابحث عن شيء ممتع وخفيف اعمله", points: 2 },
            { text: "اعمل حاجه مفيده زي القراءة او التعلم", points: 3 },
            { text: "استغلها في شيء يقربني من اهدافي", points: 4 }
        ]   
    },
    {
        question: "عندما تتخذ قرارا مهما",
        options: [
            { text: "اعتمد علي احساسي اللحظي", points: 1 },
            { text: "استشير شخصا مقرباً فقط", points: 2 },
            { text: "اجمع بعض المعلومات ثم اتخذ القرار", points: 3 },
            { text: "ادرس المميزات والعيوب بعمق وهدوء", points: 4 }
        ]
    }
];

function displayQuestion() {
    const currentQuestion = questions[currentQuestionIndex];
    document.getElementById("question").innerText = currentQuestion.question;
    
    const optionsContainer = document.getElementById("options");
    optionsContainer.innerHTML = "";
    
    currentQuestion.options.forEach((option) => {
        const button = document.createElement('button');
        button.innerText = option.text;
        button.addEventListener("click", () => {
            totalPoints += option.points;
            currentQuestionIndex++;
            if (currentQuestionIndex < questions.length) {
                displayQuestion();
            } else {
                showResult();
            }
        });
        optionsContainer.appendChild(button);
    });
}

function showResult() {
    quizScreen.classList.add('result-card');
    
    let calculatedAge = Math.floor((totalPoints * 1.1) + 4); 
    let resultMessage = "";
    
    if (calculatedAge <= 16) {
        resultMessage = "تمتلك روحاً حيوية وعفوية، تنظر للحياة ببساطة وتحب الاستمتاع باللحظة الحالية دون تعقيد.";
    } else if (calculatedAge <= 19) {
        resultMessage = "عقلك في مرحلة استكشاف وشغف عالي! تبحث عن التميز وتكوين شخصيتك المستقلة.";
    } else if (calculatedAge <= 23) {
        resultMessage = "مرحلة الطموح وبناء الذات. عقلك يبدأ في موازنة الأمور والتركيز على الأهداف المستقبلية بذكاء.";
    } else if (calculatedAge <= 27) {
        resultMessage = "ناضج وواعٍ. تستطيع التحكم في انفعالاتك وتفكر in عواقب قراراتك قبل اتخاذها.";
    } else if (calculatedAge <= 32) {
        resultMessage = "شخصية متزنة للغاية. تجمع بين الحكمة والقدرة على الإنتاج، وتتعلم من أخطائك السابقة بسرعة.";
    } else if (calculatedAge <= 38) {
        resultMessage = "صاحب رؤية عميقة وثاقبة. لا تشتتك صغائر الأمور وتعرف تماماً كيف تدير حياتك وعلاقاتك.";
    } else {
        resultMessage = "حكمة الشيوخ! تمتلك عقلاً رزيناً وقدرة استثنائية على تحليل المشاكل بهدوء واتخاذ القرارات الصائبة.";
    }

    quizScreen.innerHTML = `
        <h2>النتيجة النهائية</h2>
        <div class="age-output">عمرك العقلي الحقيقي هو: <span class="age-number">${calculatedAge}</span> سنة</div>
        <div class="description-output">${resultMessage}</div>
        
        <div class="action-buttons">
            <button onclick="location.reload()" class="retry-btn">إعادة الاختبار</button>
            <button id="shareBtn" class="share-btn">🔗 مشاركة النتيجة</button>
        </div>
    `;

    const shareBtn = document.getElementById("shareBtn");
    shareBtn.addEventListener("click", () => {
        if (navigator.share) {
            navigator.share({
                title: 'اختبار العمر العقلي',
                text: `طلع عمري العقلي الحقيقي ${calculatedAge} سنة! جرب الاختبار وشوف عمرك كام 🤔✨:`,
                url: window.location.href
            })
            .then(() => console.log('تمت المشاركة بنجاح!'))
            .catch((error) => console.log('حدث خطأ أثناء المشاركة:', error));
        } else {
            navigator.clipboard.writeText(`طلع عمري العقلي الحقيقي ${calculatedAge} سنة! جرب الاختبار من هنا: ${window.location.href}`);
            alert("تم نسخ رابط الاختبار ونفس النتيجة للحافظة! يمكنك الآن لصقها ومشاركتها مع أصدقائك.");
        }
    });
}

StartBtn.addEventListener("click", () => {
    container.style.display = "none";
    quizScreen.style.display = "block";
    displayQuestion();
});