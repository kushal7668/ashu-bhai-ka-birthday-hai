function nextPage(pageNumber){

  document.querySelectorAll(".page").forEach(page=>{
    page.classList.remove("active");
  });

  document.getElementById("page" + pageNumber).classList.add("active");

  // Confetti on last page
  if(pageNumber === 3){

    confetti({
      particleCount: 300,
      spread: 120
    });

  }
}

// RUNAWAY BUTTON 😂
const runaway = document.getElementById("runaway");

document.addEventListener("mousemove",(e)=>{

  const x = Math.random() * (window.innerWidth - 200);
  const y = Math.random() * (window.innerHeight - 100);

  runaway.style.position = "absolute";
  runaway.style.left = x + "px";
  runaway.style.top = y + "px";

});

// SOUND
function playSound(){

  document.getElementById("memeSound").play();

}