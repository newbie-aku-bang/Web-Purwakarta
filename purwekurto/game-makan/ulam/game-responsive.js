(function () {
  const hudStep = document.getElementById("step");
  const hasilFinal = document.getElementById("hasil-final");
  const centong = document.getElementById("centong");
  const startBtn = document.getElementById("startGameBtn");
  const toolbox = document.getElementById("toolbox");
  const mangkokImg = document.getElementById("mangkok-img");
  const mangkokSlot = document.getElementById("mangkok-slot");

  
  let gameStarted = false;

 
  const mainOrder = ["centong", "tahu", "telur-cabe", "telur-suwir", "timun", "kemangi"];
  let currentStep = 0;

  const bahanMap = {
    "centong": "Centong",
    "tahu": "Tahu Bacem",
    "telur-cabe": "Telur Cabe",
    "telur-suwir": "Telur Suwir",
    "timun": "Timun",
    "kemangi": "Kemangi"
  };

  const hudBahan = document.getElementById("hud-bahan");

 
  function updateHudBahan() {
    let next = currentStep < mainOrder.length ? bahanMap[mainOrder[currentStep]] : "-";
    hudBahan.textContent = "Bahan berikut: " + next;
  }

  function highlightNextBahan() {
    document.querySelectorAll(".draggable").forEach(el => el.classList.remove("highlight-bahan"));
    if (currentStep < mainOrder.length) {
      const el = document.getElementById(mainOrder[currentStep]);
      if (el) el.classList.add("highlight-bahan");
    }
  }

  function showNextBahan() {
    
    if (currentStep === 1) {
      toolbox.querySelectorAll(".draggable").forEach(el => el.style.display = "inline");
    }
  }

  function incrementStep() {
    currentStep++;
    hudStep.textContent = currentStep;
    updateHudBahan();
    highlightNextBahan();
    showNextBahan();

   
    if (currentStep >= mainOrder.length) {
      mangkokImg.style.display = "none";
      mangkokSlot.style.display = "none";
      hasilFinal.style.display = "block";
      document.getElementById("audio-selesai").play();
    }
  }

 
  startBtn.addEventListener("click", () => {
    startBtn.style.display = "none";
    gameStarted = true;
    centong.style.display = "inline";
    centong.setAttribute("data-x", 0);
    centong.setAttribute("data-y", 0);
    toolbox.querySelectorAll(".draggable").forEach(el => el.style.display = "none"); 
    currentStep = 0;
    hudStep.textContent = "0";
    updateHudBahan();
    highlightNextBahan();
  });


  interact(".draggable").draggable({
    inertia: true,
    autoScroll: true,
    listeners: {
      start(event) {
        if (!gameStarted) {
          event.interactable.stop(); 
          return;
        }
        const id = event.target.id;
        if (id !== mainOrder[currentStep]) {
          flashWrong(event.target);
          event.interactable.stop();
        }
      },
      move(event) {
        if (!gameStarted) return;
        const target = event.target;
        const x = (parseFloat(target.getAttribute("data-x")) || 0) + event.dx;
        const y = (parseFloat(target.getAttribute("data-y")) || 0) + event.dy;
        target.style.transform = `translate(${x}px, ${y}px)`;
        target.setAttribute("data-x", x);
        target.setAttribute("data-y", y);

        
        if (target.id === "centong") {
          const mangkokRect = mangkokSlot.getBoundingClientRect();
          const targetRect = target.getBoundingClientRect();
          const dx = (mangkokRect.left + mangkokRect.width / 2) - (targetRect.left + targetRect.width / 2);
          const dy = (mangkokRect.top + mangkokRect.height / 2) - (targetRect.top + targetRect.height / 2);
          const distance = Math.sqrt(dx*dx + dy*dy);
          if (distance < 50) {
            target.style.display = "none";
            incrementStep();
          }
        }
      }
    }
  });

  interact("#mangkok-slot").dropzone({
    accept: ".draggable",
    overlap: 0.5,
    ondrop(event) {
      if (!gameStarted) return;
      const dragged = event.relatedTarget;
      const id = dragged.id;

      if (id === mainOrder[currentStep]) {
        dragged.style.display = "none";
        incrementStep();
      }
    },
  });

})();


function checkOrientation() {
  const overlay = document.getElementById('rotate-overlay');
  const gameRoot = document.getElementById('game-root');
  if (!overlay || !gameRoot) return;

  if (window.innerHeight > window.innerWidth) {
    overlay.style.display = 'flex';
    gameRoot.style.display = 'none';
  } else {
    overlay.style.display = 'none';
    gameRoot.style.display = 'flex';
  }
}

window.addEventListener('DOMContentLoaded', () => {
  checkOrientation();
  window.addEventListener('resize', checkOrientation);
});
