(function () {
  const hudStep = document.getElementById("step");
  const kerakSaat = document.getElementById("kerak-saat");
  const hasilFinal = document.getElementById("hasil-final");
  const startBtn = document.getElementById("startGameBtn");

  const mainOrder = ["beras", "telur", "kelapa", "ebi", "garam"];
  const toppings = ["serundeng", "bawang"];
  let currentStep = 0; 
  let placedToppings = new Set();

  
  window.mainOrder = mainOrder;
  window.toppings = toppings;
  window.currentStep = currentStep;

  const bahanMap = {
    beras: "Beras Ketan",
    telur: "Telur Asin",
    kelapa: "Kelapa Sangrai",
    ebi: "Ebi Kering",
    garam: "Garam",
    serundeng: "Serundeng Kering",
    bawang: "Bawang Goreng",
  };


  const hudBahan = document.getElementById("hud-bahan");
  function updateHudBahan() {
    let next = "-";
    if (window.currentStep < window.mainOrder.length) {
      next = bahanMap[window.mainOrder[window.currentStep]];
    } else if (window.currentStep === window.mainOrder.length && !placedToppings.has("serundeng")) {
      next = "Serundeng Kering";
    } else if (placedToppings.has("serundeng") && !placedToppings.has("bawang")) {
      next = "Bawang Goreng";
    } else {
      next = "Selesai 🎉";
    }

    hudBahan.classList.add("fade");
    setTimeout(() => {
      hudBahan.textContent = "Bahan berikut: " + next;
      hudBahan.classList.remove("fade");
    }, 300);
  }

  
  function highlightNextBahan() {
    document.querySelectorAll(".draggable").forEach(el => {
      el.classList.remove("highlight-bahan");
    });

    let nextId = null;
    if (currentStep < mainOrder.length) {
      nextId = mainOrder[currentStep];
    } else if (currentStep === mainOrder.length && !placedToppings.has("serundeng")) {
      nextId = "serundeng";
    } else if (placedToppings.has("serundeng") && !placedToppings.has("bawang")) {
      nextId = "bawang";
    }

    if (nextId) {
      const el = document.getElementById(nextId);
      if (el) el.classList.add("highlight-bahan");
    }
  }

  
  function incrementStep() {
    currentStep++;
    window.currentStep = currentStep;
    hudStep.textContent = currentStep;
    updateHudBahan();
    highlightNextBahan();
  }

 
  startBtn.addEventListener("click", () => {
    startBtn.style.display = "none";
    hudStep.textContent = "0";
    kerakSaat.style.display = "none";
    hasilFinal.style.display = "none";
    currentStep = 0;
    placedToppings.clear();

    window.currentStep = currentStep;
    updateHudBahan();
    highlightNextBahan();
  });


  interact(".draggable").draggable({
    inertia: true,
    autoScroll: true,
    listeners: {
      move(event) {
        const target = event.target;
        const x = (parseFloat(target.getAttribute("data-x")) || 0) + event.dx;
        const y = (parseFloat(target.getAttribute("data-y")) || 0) + event.dy;
        target.style.transform = `translate(${x}px, ${y}px)`;
        target.setAttribute("data-x", x);
        target.setAttribute("data-y", y);
      },
    },
  });

  interact("#wajan-slot").dropzone({
    accept: ".draggable",
    overlap: 0.5,
    ondrop(event) {
      const dragged = event.relatedTarget;
      const bahanId = dragged.id;

      
      if (currentStep < mainOrder.length) {
        if (bahanId === mainOrder[currentStep]) {
          dragged.style.display = "none";
          incrementStep();

          if (currentStep === mainOrder.length) {
            kerakSaat.style.display = "block";
            document.getElementById("serundeng").style.display = "inline";
            highlightNextBahan();
          }
        }
      }
      
      else {
        if (toppings.includes(bahanId) && !placedToppings.has(bahanId)) {
          dragged.style.display = "none";
          placedToppings.add(bahanId);
          updateHudBahan();
          highlightNextBahan();

          if (placedToppings.size === toppings.length) {
            kerakSaat.style.display = "none";
            hasilFinal.style.display = "block";
            document.getElementById("audio-selesai").play();
          } else if (bahanId === "serundeng") {
            document.getElementById("bawang").style.display = "inline";
            highlightNextBahan();
          }
        }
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
