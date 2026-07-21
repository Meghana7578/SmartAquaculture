// ===============================
// SMART AQUAFARM JAVASCRIPT
// ===============================


// ===============================
// NAVBAR SHADOW ON SCROLL
// ===============================

window.addEventListener("scroll", function(){

    const navbar = document.querySelector(".navbar");

    if(window.scrollY > 50){

        navbar.style.boxShadow =
        "0 5px 20px rgba(0,0,0,0.25)";

    }
    else{

        navbar.style.boxShadow="none";

    }

});



// ===============================
// SMOOTH SCROLL
// ===============================


document.querySelectorAll('a[href^="#"]').forEach(anchor=>{


    anchor.addEventListener("click",function(e){


        e.preventDefault();


        const target =
        document.querySelector(
        this.getAttribute("href")
        );


        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }


    });


});




// ===============================
// ACTIVE NAV LINK
// ===============================


const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".nav-link");


window.addEventListener("scroll",()=>{


let current="";


sections.forEach(section=>{


const sectionTop =
section.offsetTop-100;


if(scrollY >= sectionTop){

current=section.getAttribute("id");

}


});


navLinks.forEach(link=>{


link.classList.remove("active");


if(link.getAttribute("href")
==
"#"+current){

link.classList.add("active");

}


});


});




// ===============================
// STATISTICS COUNTER
// ===============================


const counters =
document.querySelectorAll(".stats h2");


let counterStarted=false;



function startCounter(){


if(counterStarted) return;


const stats =
document.querySelector(".stats");


if(!stats) return;


const position =
stats.getBoundingClientRect().top;



if(position < window.innerHeight){


counterStarted=true;



counters.forEach(counter=>{


let target =
parseInt(
counter.innerText.replace(/\D/g,'')
);


let count=0;



let interval =
setInterval(()=>{


count += Math.ceil(target/50);



if(count >= target){


count=target;

clearInterval(interval);


}



if(counter.innerText.includes("%")){


counter.innerText =
count+"%";


}
else{


counter.innerText =
count+"+";


}



},30);



});



}



}



window.addEventListener(
"scroll",
startCounter
);





// ===============================
// SCROLL REVEAL ANIMATION
// ===============================


const revealElements =
document.querySelectorAll(
".card, section:not(.hero)"
);



revealElements.forEach(element=>{


element.style.opacity="0";

element.style.transform=
"translateY(40px)";


element.style.transition=
"0.8s";


});




function reveal(){


let trigger =
window.innerHeight-100;



revealElements.forEach(element=>{


let top =
element.getBoundingClientRect().top;



if(top < trigger){


element.style.opacity="1";


element.style.transform=
"translateY(0)";


}



});


}



window.addEventListener(
"scroll",
reveal
);


window.addEventListener(
"load",
reveal
);





// ===============================
// WATER QUALITY LIVE UPDATE
// ===============================


function updateWaterQuality(){


const ph =
(7 + Math.random()).toFixed(1);


const oxygen =
(6 + Math.random()).toFixed(1);


const temperature =
Math.floor(
Math.random()*3
)+27;



const waterCards =
document.querySelectorAll(
"#dashboard h3"
);



if(waterCards.length >= 4){


waterCards[2].innerHTML =
ph;


}


}


setInterval(
updateWaterQuality,
5000
);





// ===============================
// FISH HEALTH BADGE EFFECT
// ===============================


const badges =
document.querySelectorAll(".badge");



badges.forEach(badge=>{


badge.addEventListener(
"mouseenter",
()=>{


badge.style.transform=
"scale(1.15)";


}
);



badge.addEventListener(
"mouseleave",
()=>{


badge.style.transform=
"scale(1)";


}
);



});




// ===============================
// BACK TO TOP BUTTON
// ===============================


const topBtn =
document.createElement("button");



topBtn.innerHTML="↑";


topBtn.id="topBtn";


document.body.appendChild(topBtn);



Object.assign(
topBtn.style,
{

position:"fixed",

bottom:"20px",

right:"20px",

width:"45px",

height:"45px",

border:"none",

borderRadius:"50%",

background:"#0077b6",

color:"white",

fontSize:"22px",

cursor:"pointer",

display:"none",

zIndex:"999"

}

);




window.addEventListener(
"scroll",
()=>{


if(window.scrollY>300){

topBtn.style.display="block";

}

else{

topBtn.style.display="none";

}


});



topBtn.onclick=function(){


window.scrollTo({

top:0,

behavior:"smooth"

});


};




// ===============================
// CONTACT FORM
// ===============================


const form =
document.querySelector("form");



if(form){


form.addEventListener(
"submit",
function(e){


e.preventDefault();


alert(
"Thank you! Smart AquaFarm team will contact you soon."
);



form.reset();



});


}




// ===============================
// IMAGE HOVER EFFECT
// ===============================


const images =
document.querySelectorAll(
".gallery img"
);



images.forEach(img=>{


img.addEventListener(
"click",
()=>{


img.style.transform=
"scale(1.1)";


setTimeout(()=>{


img.style.transform=
"scale(1)";


},500);



});


});




// ===============================
// PAGE LOADING EFFECT
// ===============================


window.addEventListener(
"load",
()=>{


document.body.style.opacity="0";


setTimeout(()=>{


document.body.style.transition=
"1s";


document.body.style.opacity="1";


},100);



});




// ===============================
// CONSOLE MESSAGE
// ===============================


console.log(
"Welcome to Smart AquaFarm 🌊🐟"
);