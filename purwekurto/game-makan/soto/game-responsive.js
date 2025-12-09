(function () {
  const hudStep = document.getElementById("step");
  const hasilFinal = document.getElementById("hasil-final");
  const centong = document.getElementById("centong");
  const startBtn = document.getElementById("startGameBtn");

  const mainOrder = ["daging", "kentang", "tomat", "jeruk"];
  const toppings = ["emping", "bawang"];
  let currentStep = 0;
  let placedToppings = new Set();

  const bahanMap = {
    daging: "Daging",
    kentang: "Kentang",
    tomat: "Tomat",
    jeruk: "Jeruk Limau",
    emping: "Emping",
    bawang: "Bawang Goreng",
    centong: "Centong",
  };

  const hudBahan = document.getElementById("hud-bahan");

  function updateHudBahan() {
    let next = "-";
    if (currentStep < mainOrder.length) next = bahanMap[mainOrder[currentStep]];
    else if (!placedToppings.has("emping")) next = "Emping";
    else if (!placedToppings.has("bawang")) next = "Bawang Goreng";
    else next = "Centong (drag ke mangkok)";
    hudBahan.textContent = "Bahan berikut: " + next;
  }

  function highlightNextBahan() {
    document.querySelectorAll(".draggable").forEach(el => el.classList.remove("highlight-bahan"));
    let nextId = null;
    if (currentStep < mainOrder.length) nextId = mainOrder[currentStep];
    else if (!placedToppings.has("emping")) nextId = "emping";
    else if (!placedToppings.has("bawang")) nextId = "bawang";
    else nextId = "centong";

    if (nextId) {
      const el = document.getElementById(nextId);
      if (el) el.classList.add("highlight-bahan");
    }
  }

  function checkCentongVisibility() {
    if (currentStep >= mainOrder.length && placedToppings.size === toppings.length) {
      centong.style.display = "inline";
      centong.setAttribute("data-x", 0);
      centong.setAttribute("data-y", 0);
      centong.style.transform = "translate(0px, 0px)";
    }
  }

  function incrementStep() {
    currentStep++;
    hudStep.textContent = currentStep;
    updateHudBahan();
    highlightNextBahan();
    checkCentongVisibility();
  }

  startBtn.addEventListener("click", () => {
    startBtn.style.display = "none";
    hasilFinal.style.display = "none";
    centong.style.display = "none";
    currentStep = 0;
    placedToppings.clear();
    hudStep.textContent = "0";
    updateHudBahan();
    highlightNextBahan();
  });


  interact(".draggable").draggable({
    inertia: true,
    autoScroll: true,
    listeners: {
      start(event) {
        const id = event.target.id;
        let nextId = null;

        if (currentStep < mainOrder.length) nextId = mainOrder[currentStep];
        else if (!placedToppings.has("emping")) nextId = "emping";
        else if (!placedToppings.has("bawang")) nextId = "bawang";
        else nextId = "centong";

        if (id !== nextId) {
          flashWrong(event.target); 
          event.interactable.stop(); 
        }
      },
      move(event) {
        const target = event.target;
        const x = (parseFloat(target.getAttribute("data-x")) || 0) + event.dx;
        const y = (parseFloat(target.getAttribute("data-y")) || 0) + event.dy;
        target.style.transform = `translate(${x}px, ${y}px)`;
        target.setAttribute("data-x", x);
        target.setAttribute("data-y", y);

       
        if (target.id === "centong") {
          const mangkok = document.getElementById("mangkok-slot");
          const mangkokRect = mangkok.getBoundingClientRect();
          const targetRect = target.getBoundingClientRect();

          const dx = (mangkokRect.left + mangkokRect.width/2) - (targetRect.left + targetRect.width/2);
          const dy = (mangkokRect.top + mangkokRect.height/2) - (targetRect.top + targetRect.height/2);
          const distance = Math.sqrt(dx*dx + dy*dy);

          if (distance < 50) {
            target.style.display = "none";
            hasilFinal.style.display = "block";
            document.getElementById("audio-selesai").play();
          }
        }
      }
    }
  });


  interact("#mangkok-slot").dropzone({
    accept: ".draggable",
    overlap: 0.5,
    ondrop(event) {
      const dragged = event.relatedTarget;
      const id = dragged.id;

      
      if (currentStep < mainOrder.length && id === mainOrder[currentStep]) {
        dragged.style.display = "none";
        incrementStep();
        return;
      }

      
      if (toppings.includes(id) && !placedToppings.has(id)) {
        dragged.style.display = "none";
        placedToppings.add(id);
        updateHudBahan();
        highlightNextBahan();
        incrementStep();
        return;
      }

      
      if (id === "centong") {
        dragged.style.display = "none";
        hasilFinal.style.display = "block";
        document.getElementById("audio-selesai").play();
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
