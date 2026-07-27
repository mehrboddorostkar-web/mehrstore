// ===============================
// Loader
// ===============================

window.addEventListener("load", () => {

const loader = document.querySelector(".loader");

loader.style.opacity = "0";

setTimeout(() => {

loader.style.display = "none";

},600);

});


// ===============================
// Navbar Scroll Effect
// ===============================

const nav = document.querySelector("nav");

window.addEventListener("scroll",()=>{

if(window.scrollY > 80){

nav.classList.add("active");

}else{

nav.classList.remove("active");

}

});


// ===============================
// Typing Effect
// ===============================

const heroTitle=document.querySelector(".hero-left h1");

const text="وبسایت‌هایی که مشتری جذب می‌کنند";

heroTitle.innerHTML="";

let index=0;

function typeWriter(){

if(index<text.length){

heroTitle.innerHTML+=text.charAt(index);

index++;

setTimeout(typeWriter,60);

}

}

typeWriter();


// ===============================
// Reveal Animation
// ===============================

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

document.querySelectorAll(".service-card,.project,.price-card,.testimonial").forEach(el=>{

observer.observe(el);

});


// ===============================
// Number Counter
// ===============================

const counters=document.querySelectorAll(".stats h2");

counters.forEach(counter=>{

const update=()=>{

const target=+counter.innerText.replace(/\D/g,'');

let current=+counter.getAttribute("data-count")||0;

const speed=Math.ceil(target/50);

current+=speed;

if(current<target){

counter.setAttribute("data-count",current);

counter.innerText=current+"+";

requestAnimationFrame(update);

}else{

counter.innerText=counter.innerText;

}

}

update();

});
// ===============================
// Mouse Glow
// ===============================

const glow = document.createElement("div");

glow.className = "mouse-glow";

document.body.appendChild(glow);

document.addEventListener("mousemove",(e)=>{

glow.style.left = e.clientX + "px";

glow.style.top = e.clientY + "px";

});


// ===============================
// 3D Cards
// ===============================

document.querySelectorAll(".service-card,.price-card,.project").forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect = card.getBoundingClientRect();

const x = e.clientX - rect.left;

const y = e.clientY - rect.top;

const rotateX = ((y/rect.height)-0.5)*18;

const rotateY = ((x/rect.width)-0.5)*-18;

card.style.transform = `perspective(1000px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
scale(1.05)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform="perspective(1000px) rotateX(0) rotateY(0) scale(1)";

});

});


// ===============================
// Smooth Scroll
// ===============================

document.querySelectorAll("a[href^='#']").forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href")).scrollIntoView({

behavior:"smooth"

});

});

});


// ===============================
// Back To Top
// ===============================

const topBtn=document.createElement("button");

topBtn.innerHTML="↑";

topBtn.className="topBtn";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topBtn.classList.add("show");

}else{

topBtn.classList.remove("show");

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};


// ===============================
// Hero Parallax
// ===============================

window.addEventListener("scroll",()=>{

const hero=document.querySelector("header");

hero.style.backgroundPositionY=window.scrollY*0.5+"px";

});


// ===============================
// Console
// ===============================

console.log("%cMEHRBOD WEB","font-size:30px;color:#00eaff;font-weight:bold;");
console.log("%cWebsite Loaded Successfully 🚀","font-size:18px;color:#ff00ff;");