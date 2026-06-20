const steps = {
    0: {
        text: "هلو عهد",
        img: "kitty1.jpg",
        buttons: [{ text: "هلو", next: 1 }]
    },
    1: {
        text: "عهودتي عندي لك سوال",
        img: "kitty2.jpg",
        buttons: [{ text: "ايش هو؟", next: 2 }]
    },
    2: {
        text: "بس مستحي أسألكِ اياه 🙈",
        img: "kitty3.jpg",
        buttons: [{ text: "اسأليني", next: 3 }]
    },
    3: {
        text: "تحبينا ولا لا؟",
        img: "kitty4.jpg",
        buttons: [
            { text: "نعم", next: 5 },
            { text: "مادري", next: 4 }
        ]
    },
    4: {
        text: "ايش ها 🧐 تحبينا ولا  لا؟",
        img: "kitty4.jpg",
        buttons: [{ text: "مادري", next: 5 }]
    },
    5: {
        text: "اذا تحبينا إضغطي على القلب 🥰",
        img: "kitty5.jpg",
        buttons: [{ text: "❤️", next: "START_TYPING", isHeart: true }]
    }
};

const fullMessage = "أحبك يا روح روحي أحبك يا نبضي أميرتي حبيبه قلبي روحي عمري فؤادي نور عيوني الله لا يحرمني منك ومن قلبك الي مافي منه ب الدنيا كلة يا قمري والله وجودك معي نعمة عظيمة يا حظي فيك وجودك معي لحاله يساوي الدنيا وما فيها والله اننا اخاف عليك أكثر من كل شي ب الدنيا ووعد ما أتركك لنهاية العمر ببقى معك أحبك حب لو أجلس طول العمر والله ما اوفيك حقك يا قمري الله لا يحرمني منك ولا يحرمني من صوتك إلي يرد الروح والله أحبك عهودتي أقسم بالله اننا بدونك ما بقدر أعيش والله حبيبتي لا تتوقعي مني يوم أتركك أترك الحياة بكلة ولا أتركك بيوم واحد حبيبتي أنا اكون مبسوط لما أشوفك مرتاحة وبخير و تضحكي والله ضحكتك لحالها تخلينا سعيد طول العمر و لما أنتي تكوني بخير الدنيا كلة عندي بخير اهم شي عندي ب عمري أنتي و روحك ألي مافي أحن و اطيب منها انا فدالك حبيبتي الله لا يحرمني منك الله يحفظك و يسعدك و يخليلي اياكي أميرتي القمر أحبك عهودتي الله يبعد عنك كل شر يا عمري انتي انا فدالك حبيبتي يا راحتي و أماني والله لو ألف الدنيا بكلة ما بحصل أحلى و اطيب و احن منك حبيبتي والله يا عمري عوضتينا عن حاجات كثيرة انا فدالك حبيبتي ♥️🥹.";

function nextStep(stepId) {
    if (stepId === "START_TYPING") {
        document.getElementById("story-scene").classList.remove("active");
        document.getElementById("poem-scene").classList.add("active");
        startTypingEffect();
        return;
    }

    const currentData = steps[stepId];
    if (!currentData) return;

    document.getElementById("story-text").innerText = currentData.text;
    document.getElementById("kitty-img").src = currentData.img;

    const btnContainer = document.getElementById("btn-container");
    btnContainer.innerHTML = "";

    currentData.buttons.forEach(btnInfo => {
        const button = document.createElement("button");
        button.innerText = btnInfo.text;
        button.className = btnInfo.isHeart ? "heart-btn" : "btn";
        button.onclick = () => nextStep(btnInfo.next);
        btnContainer.appendChild(button);
    });
}

function startTypingEffect() {
    let i = 0;
    const target = document.getElementById("typing-text");
    target.innerHTML = "";
    
    const timer = setInterval(() => {
        if (i < fullMessage.length) {
            target.innerHTML += fullMessage.charAt(i);
            i++;
        } else {
            clearInterval(timer);
            document.getElementById("love-btn").style.display = "block";
        }
    }, 40);
}

function goToMusicScene() {
    document.getElementById("poem-scene").classList.remove("active");
    document.getElementById("music-scene").classList.add("active");
    startPlayerHearts();
}

const audio = document.getElementById("bg-music");
const playBtn = document.getElementById("playBtn");
const currentTimeTxt = document.getElementById("current-time");
const durationTxt = document.getElementById("duration");
const progressFill = document.getElementById("progressFill");

function toggleMusic() {
    if (audio.paused) { 
        audio.play(); 
        playBtn.innerText = "⏸"; 
    } else { 
        audio.pause(); 
        playBtn.innerText = "▶"; 
    }
}

function forwardAudio() { audio.currentTime += 5; }
function backAudio() { audio.currentTime -= 5; }

audio.addEventListener("timeupdate", () => {
    const current = audio.currentTime;
    const duration = audio.duration || 0;
    
    const percent = (current / duration) * 100;
    progressFill.style.width = percent + "%";
    
    let curMins = Math.floor(current / 60);
    let curSecs = Math.floor(current % 60);
    if (curSecs < 10) curSecs = "0" + curSecs;
    currentTimeTxt.innerText = curMins + ":" + curSecs;
    
    let durMins = Math.floor(duration / 60);
    let durSecs = Math.floor(duration % 60);
    if (curSecs < 10) durSecs = "0" + durSecs;
    durationTxt.innerText = isNaN(durMins) ? "0:00" : durMins + ":" + durSecs;
});

function restartStory() {
    audio.pause(); 
    audio.currentTime = 0;
    playBtn.innerText = "▶";
    document.getElementById("music-scene").classList.remove("active");
    document.getElementById("poem-scene").classList.remove("active");
    document.getElementById("story-scene").classList.add("active");
    nextStep(0);
}

function createBackgroundHearts() {
    const bg = document.getElementById("heartsBg");
    setInterval(() => {
        const heart = document.createElement("div");
        heart.className = "heart";
        heart.innerText = "❤️";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (Math.random() * 3 + 5) + "s";
        bg.appendChild(heart);
        setTimeout(() => heart.remove(), 8000);
    }, 600);
}

function startPlayerHearts() {
    const container = document.getElementById("playerHearts");
    setInterval(() => {
        if (!document.getElementById("music-scene").classList.contains("active")) return;
        const miniHeart = document.createElement("div");
        miniHeart.className = "mini-heart";
        miniHeart.innerText = "❤️";
        miniHeart.style.left = Math.random() * 100 + "%";
        container.appendChild(miniHeart);
        setTimeout(() => miniHeart.remove(), 2000);
    }, 300);
}

window.onload = createBackgroundHearts;