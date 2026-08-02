const loading = document.getElementById("loading");
const giftSection = document.getElementById("gift-section");
const birthdaySection = document.getElementById("birthday-section");
const openGift = document.getElementById("openGift");
const cakeSection = document.getElementById("cake-section");
const cutCake = document.getElementById("cutCake");
const wishesSection = document.getElementById("wishes-section");
const birthdayMusic = document.getElementById("birthdayMusic");
const confettiContainer = document.getElementById("confetti-container");
const fireworksContainer = document.getElementById("fireworks-container");
const memorySection = document.getElementById("memory-section");
const memoryPhoto = document.getElementById("memoryPhoto");
const memoryGrid = document.getElementById("memoryGrid");



window.addEventListener("load", () => {

    setTimeout(() => {

        loading.style.display = "none";
        giftSection.classList.remove("hidden");

        birthdayMusic.volume = 0.4;

        birthdayMusic.play().catch(err => {
            console.log("Autoplay blocked:", err);
        });

    }, 10000);

});

// window.addEventListener("load", () => {

//     setTimeout(() => {

//         loading.style.display = "none";

//         giftSection.classList.remove("hidden");

//         birthdayMusic.volume = 0.4;

//         birthdayMusic.currentTime = 0;

//         birthdayMusic.play().catch(err => {
//             console.log("Autoplay blocked:", err);
//         });

//     }, 10000);

// });

// Open Gift

// openGift.addEventListener("click",()=>{

//     giftSection.classList.add("hidden");

//     birthdaySection.classList.remove("hidden");
//     // birthdayMusic.volume = 0.4;
//     birthdayMusic.play();
//     startSlideshow();

//     typeMessage();

// });
openGift.addEventListener("click",()=>{

    birthdayMusic.volume = 0.4;

    if (birthdayMusic.paused) {
        birthdayMusic.play();
    }

    giftSection.classList.add("hidden");
    birthdaySection.classList.remove("hidden");

    startSlideshow();
    typeMessage();

});
// Photo Slideshow

const slideshow = document.getElementById("slideshow");

let currentPhoto = 1;
let slideshowInterval;

function startSlideshow() {

    slideshowInterval = setInterval(() => {

        currentPhoto++;

        if(currentPhoto > 10){

    clearInterval(slideshowInterval);

    setTimeout(()=>{

        birthdaySection.classList.add("hidden");

        cakeSection.classList.remove("hidden");

    },1000);

    return;

}

        slideshow.style.opacity = 0;
        slideshow.style.transform = "scale(0.96)";
        setTimeout(()=>{
            slideshow.src = `assets/images/photo${currentPhoto}.jpg`;
            slideshow.style.opacity = 1;
            slideshow.style.transform = "scale(1)";
        },500);
    }, 3000);

}
/* ===========================
   Typing Wishes Animation
=========================== */

const wishText = document.getElementById("wishText");

const message = `Happy Birthday Pandu ❤️

Wishing You A Very Very Happy Birthday Ma ... 🎉
yepudu Happy ga vundali ma ... 😊 ✨
pandu yepudu navutane vundali na best half yepudu happy ga vundali ... ❤️
Wish You Many Many More Happy Returns Of The Day... 🎂✨✨✨

Love You So Much Ma Pandu... ✨❤️❤️❤️✨`;

let index = 0;

function typeMessage(){

    if(index < message.length){

        wishText.innerHTML += message.charAt(index);

        index++;

        setTimeout(typeMessage,40);

    }

}

cutCake.addEventListener("click",()=>{

    launchConfetti();
    launchFireworks();

    setTimeout(()=>{

        cakeSection.classList.add("hidden");

        wishesSection.classList.remove("hidden");

        // ❤️ 10 seconds tarvata memories start
        setTimeout(()=>{

            wishesSection.classList.add("hidden");

            memorySection.classList.remove("hidden");

            startMemorySlideshow();

        },10000);

    },3000);

});

function launchConfetti(){

    const colors = [
        "#ff4d88",
        "#ffd700",
        "#00e5ff",
        "#7cff6b",
        "#ffffff"
    ];

    for(let i=0;i<120;i++){

        const confetti = document.createElement("div");

        confetti.classList.add("confetti");

        confetti.style.left = Math.random()*100 + "vw";

        confetti.style.background =
            colors[Math.floor(Math.random()*colors.length)];

        confetti.style.animationDelay =
            Math.random()*2 + "s";

        confettiContainer.appendChild(confetti);

        setTimeout(()=>{

            confetti.remove();

        },5000);

    }

}

function launchFireworks(){

    const colors = [
        "#ff4d88",
        "#ffd700",
        "#00e5ff",
        "#7cff6b",
        "#ffffff",
        "#ff9800"
    ];

    for(let i=0;i<25;i++){

        setTimeout(()=>{

            const firework=document.createElement("div");

            firework.classList.add("firework");

            firework.style.left=Math.random()*100+"vw";

            firework.style.top=Math.random()*70+"vh";

            firework.style.background=
            colors[Math.floor(Math.random()*colors.length)];

            fireworksContainer.appendChild(firework);

            setTimeout(()=>{

                firework.remove();

            },1500);

        },i*200);

    }

}

function startMemorySlideshow(){

    let photo = 1;

    const interval = setInterval(()=>{

        if(photo > 10){

            clearInterval(interval);

            return;

        }

        const img = document.createElement("img");

        img.src = `assets/images/photo${photo}.jpg`;

        img.className = "memory-photo";

        memoryGrid.appendChild(img);

        setTimeout(()=>{

            img.classList.add("show");

        },100);

        photo++;

    },800);

}
