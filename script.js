function calculateBMI(){

let height=document.getElementById("height").value;

let weight=document.getElementById("weight").value;

if(height==="" || weight===""){

alert("Please enter height and weight");

return;

}

height=height/100;

let bmi=(weight/(height*height)).toFixed(1);

document.getElementById("result").innerHTML=bmi;

let status="";

if(bmi<18.5){

status="Underweight";

}

else if(bmi<25){

status="Normal Weight";

}

else if(bmi<30){

status="Overweight";

}

else{

status="Obese";

}

document.getElementById("status").innerHTML=status;

}
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const button = item.querySelector(".faq-question");

    button.addEventListener("click", () => {

        faqItems.forEach(faq => {

            if(faq !== item){

                faq.classList.remove("active");

            }

        });

        item.classList.toggle("active");

    });

});
/*=========================
MOBILE MENU
=========================*/

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {

    menuToggle.classList.toggle("active");

    navLinks.classList.toggle("active");

});

/* Close Menu on Click */

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        menuToggle.classList.remove("active");

        navLinks.classList.remove("active");

    });

});
/*=========================
SCROLL TO TOP
=========================*/

const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 400){

        scrollTopBtn.classList.add("show");

    }

    else{

        scrollTopBtn.classList.remove("show");

    }

});

scrollTopBtn.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});



/*=========================
DARK MODE
=========================*/

const themeBtn=document.getElementById("theme-toggle");

themeBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark-mode");

const icon=themeBtn.querySelector("i");

if(document.body.classList.contains("dark-mode")){

icon.classList.remove("fa-moon");

icon.classList.add("fa-sun");

localStorage.setItem("theme","dark");

}else{

icon.classList.remove("fa-sun");

icon.classList.add("fa-moon");

localStorage.setItem("theme","light");

}

});

if(localStorage.getItem("theme")==="dark"){

document.body.classList.add("dark-mode");

themeBtn.querySelector("i").classList.replace("fa-moon","fa-sun");

}
const themeBtn = document.getElementById("theme-toggle");

if(themeBtn){

    themeBtn.addEventListener("click",()=>{

        document.body.classList.toggle("dark-mode");

    });

}