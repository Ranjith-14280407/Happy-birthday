const gift = document.getElementById("startBtn");

const welcome = document.getElementById("welcome");

const letter = document.getElementById("letter");

gift.onclick = ()=>{

document.querySelector(".lid").style.transform =
"rotate(-35deg) translateY(-25px)";

setTimeout(()=>{

welcome.style.display="none";

letter.style.display="block";

},800);

};
const envelope=document.getElementById("envelope");

const message=document.getElementById("message");

envelope.onclick=()=>{

document.querySelector(".envelope-lid").style.transform="rotateX(180deg)";

setTimeout(()=>{

message.style.display="block";

envelope.style.display="none";

document.querySelector(".tapText").style.display="none";

},700);

};
const memoryBtn=document.getElementById("memoryBtn");

const gallery=document.getElementById("gallery");

memoryBtn.onclick=()=>{

letter.style.display="none";

gallery.style.display="block";

};
const photos = document.querySelectorAll(".photo-card img");

const viewer = document.getElementById("photoViewer");
const viewerImg = document.getElementById("viewerImg");
const viewerQuote = document.getElementById("viewerQuote");
const photoCount = document.getElementById("photoCount");

const quotes = [

"The day you stole my heart forever ❤️",

"Your smile is my favorite place 🥰",

"Every moment with you is magical ✨",

"You are my peace in every storm ❤️",

"My happiest memories begin with you 💕",

"You make my world beautiful 🌸",

"No distance can separate our hearts ❤️",

"My forever Bangaram 💖",

"Every picture tells our love story 📖",

"I'll choose you in every lifetime 💍"

];
let current=0;
function typeWriter(text){

    viewerQuote.innerHTML="";

    let i=0;

    let timer=setInterval(()=>{

        viewerQuote.innerHTML+=text.charAt(i);

        i++;

        if(i>=text.length){
            clearInterval(timer);
        }

    },40);

}

function showPhoto(index){

    current=index;

    viewer.style.display="flex";

    viewerImg.src=photos[index].src;

    photoCount.innerHTML=(index+1)+" / "+photos.length;

    typeWriter(quotes[index]);

}
photos.forEach((photo, index) => {

    photo.addEventListener("click", () => {
        showPhoto(index);
    });

});
// Swipe

let startX = 0;

viewer.addEventListener("touchstart",(e)=>{

startX = e.touches[0].clientX;

});

viewer.addEventListener("touchend",(e)=>{

let endX = e.changedTouches[0].clientX;

if(startX-endX>50){

if(current<photos.length-1){

showPhoto(current+1);

}

}

if(endX-startX>50){

if(current>0){

showPhoto(current-1);

}

}

});
document.getElementById("closeViewer").addEventListener("click", function(e){
    e.stopPropagation();
    viewer.style.display = "none";
});
const timelineBtn=document.getElementById("timelineBtn");
const timeline=document.getElementById("timeline");
const giftSectionBtn=document.getElementById("giftSectionBtn");

timelineBtn.onclick=()=>{

gallery.style.display="none";
timeline.style.display="block";
};
const gifts=document.getElementById("gifts");

giftSectionBtn.onclick=()=>{

timeline.style.display="none";

gifts.style.display="block";

};
const loveBtn=document.getElementById("loveBtn");
const reasons=document.getElementById("reasons");

loveBtn.onclick=()=>{

gifts.style.display="none";
reasons.style.display="block";

};

const reasonText=document.getElementById("reasonText");
const reasonCount=document.getElementById("reasonCount");

const reasonsList=[

"Because your smile makes my world brighter ❤️",
"Because you're my best friend 🥰",
"Because you believe in me 💕",
"Because you make me feel complete ❤️",
"Because your laugh is my favorite sound 😊",
"Because you're kind to everyone 🌸",
"Because you always understand me 💖",
"Because every day with you is special ✨",
"Because you make distance feel small 🌍",
"Because you are my peace ❤️",
"Because you inspire me 💫",
"Because your hugs feel like home 🤗",
"Because you never stop caring 💞",
"Because your eyes tell a beautiful story 👀",
"Because you are my greatest blessing 🙏",
"Because every memory with you is priceless 📸",
"Because you make my future exciting 💍",
"Because I love being with you 🌹",
"Because you are my Bangaram ❤️",
"Because I'll always choose you ❤️"

];

let reasonIndex=0;

document.getElementById("nextReason").onclick=()=>{

if(reasonIndex<reasonsList.length){

reasonText.innerHTML=reasonsList[reasonIndex];

reasonCount.innerHTML=(reasonIndex+1)+" / "+reasonsList.length;

reasonIndex++;

}else{

reasonText.innerHTML="No matter how many reasons I write, they will never be enough. I love you forever, Bangaram ❤️";

document.getElementById("nextReason").style.display="none";

}

};
const finalBtn = document.getElementById("finalBtn");
const finalPage = document.getElementById("final");
const restartBtn = document.getElementById("restartBtn");

finalBtn.onclick = () => {

    reasons.style.display = "none";
    finalPage.style.display = "block";

    startFireworks();

    setTimeout(() => {

        finalPage.style.display = "none";
        lastPage.style.display = "block";

    }, 20000);

};
restartBtn.onclick = () => {

    location.reload();

};
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

function firework(x, y){

    let particles = [];

    for(let i=0;i<60;i++){

        particles.push({
            x:x,
            y:y,
            angle:Math.random()*Math.PI*2,
            speed:Math.random()*5+2,
            radius:3,
            alpha:1
        });

    }

    function animate(){

        ctx.clearRect(0,0,canvas.width,canvas.height);

        particles.forEach(p=>{

            p.x += Math.cos(p.angle)*p.speed;
            p.y += Math.sin(p.angle)*p.speed;

            p.speed *= 0.98;
            p.alpha -= 0.015;

            ctx.beginPath();
            ctx.arc(p.x,p.y,p.radius,0,Math.PI*2);
            ctx.fillStyle=`rgba(255,${Math.random()*255},${Math.random()*255},${p.alpha})`;
            ctx.fill();

        });

        particles = particles.filter(p=>p.alpha>0);

        if(particles.length>0){
            requestAnimationFrame(animate);
        }

    }

    animate();

}

function startFireworks(){

    let count = 0;

    let timer = setInterval(()=>{

        firework(
            Math.random()*canvas.width,
            Math.random()*canvas.height*0.5 + 50
        );

        count++;

        if(count==12){
            clearInterval(timer);
        }

    },700);

}
const lastPage=document.getElementById("lastSurprise");
const finalEnvelope=document.getElementById("finalEnvelope");
const lastLetter=document.getElementById("lastLetter");

finalEnvelope.onclick=()=>{

document.querySelector(".finalLid").style.transform="rotateX(180deg)";

setTimeout(()=>{

lastLetter.style.display="block";
music.play();
playing=true;
musicBtn.innerHTML="⏸️";
musicBtn.classList.add("musicRotate");

finalEnvelope.style.display="none";

},700);

};
const music=document.getElementById("bgMusic");
const musicBtn=document.getElementById("musicBtn");

let playing=false;

musicBtn.onclick=()=>{

    if(!playing){

        music.play();
        playing=true;
        musicBtn.innerHTML="⏸️";
        musicBtn.classList.add("musicRotate");

    }else{

        music.pause();
        playing=false;
        musicBtn.innerHTML="🎵";
        musicBtn.classList.remove("musicRotate");

    }

};
const loader = document.getElementById("loader");

window.addEventListener("load", () => {

    setTimeout(() => {

        loader.style.opacity = "0";
        loader.style.transition = "1s";

        setTimeout(() => {
            loader.style.display = "none";
        },1000);

    },4000);

});
const loadingText=document.getElementById("loadingText");

const text="Preparing Something Special For Kanammaa..❤️";

let i=0;

const typing=setInterval(()=>{

loadingText.innerHTML+=text.charAt(i);

i++;

if(i>=text.length){

clearInterval(typing);

}

},80);