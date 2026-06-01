const letter = document.getElementById("openLetter");
const content = document.getElementById("content");
const music = document.getElementById("bgMusic");

letter.addEventListener("click", () => {

document.getElementById("envelopeSection").style.display="none";
content.style.display="block";

music.play();

window.scrollTo({
top:0,
behavior:"smooth"
});

});

function createHeart(){

const heart=document.createElement("div");

heart.classList.add("heart");

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(Math.random()*20+15)+"px";

document.body.appendChild(heart);

setTimeout(()=>{
heart.remove();
},8000);

}

setInterval(createHeart,600);
