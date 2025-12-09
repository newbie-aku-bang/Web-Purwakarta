(function () {
  const hudStep = document.getElementById("step");
  const hasilFinal = document.getElementById("hasil-final");
  const mangkokImg = document.getElementById("mangkok-img");
  const startBtn = document.getElementById("startGameBtn");

  const bahan = ["batu-es", "kue-mayang", "santan"];
  let currentStep = 0;

  const hudBahan = document.getElementById("hud-bahan");

 
  function updateHudBahan() {
    if (currentStep < bahan.length) {
      const nextBahan = document.getElementById(bahan[currentStep]).alt;
      hudBahan.textContent = `Langkah ${currentStep + 1}: Masukkan ${nextBahan}`;
      hudStep.textContent = currentStep;
    } else {
      hudBahan.textContent = "Semua bahan telah masuk!";
      hudStep.textContent = bahan.length;
    }
  }


  startBtn.addEventListener("click", () => {
    startBtn.style.display = "none";
    hasilFinal.style.display = "none";
    mangkokImg.style.display = "block"; 
    currentStep = 0;

  
    bahan.forEach(id => {
      const el = document.getElementById(id);
      el.style.display = "block";
      el.style.transform = "translate(0px, 0px)";
      el.setAttribute("data-x", 0);
      el.setAttribute("data-y", 0);
    });

    updateHudBahan();
  });


  interact(".draggable").draggable({
    inertia: true,
    autoScroll: true,
    listeners: {
      move(event) {
        if (!window.isGameStarted()) return;
        const target = event.target;
        const x = (parseFloat(target.getAttribute("data-x")) || 0) + event.dx;
        const y = (parseFloat(target.getAttribute("data-y")) || 0) + event.dy;
        target.style.transform = `translate(${x}px, ${y}px)`;
        target.setAttribute("data-x", x);
        target.setAttribute("data-y", y);
      }
    }
  });

  
  interact("#mangkok-slot").dropzone({
    accept: ".draggable",
    overlap: 0.5,
    ondrop(event) {
      if (!window.isGameStarted()) return;

      const dragged = event.relatedTarget;
      const id = dragged.id;

      
      if (id === bahan[currentStep]) {
        
        dragged.style.display = "none";
        currentStep++;

        
        updateHudBahan();

        
        if (currentStep === bahan.length) {
          mangkokImg.style.display = "none"; 
          hasilFinal.style.display = "block"; 
          const audio = document.getElementById("audio-selesai");
          if (audio) {
            try { audio.currentTime = 0; audio.volume = 0.6; audio.play().catch(()=>{}); } catch(e){}
          }
        }
      } else {
        
        dragged.style.transition = 'transform 150ms';
        dragged.style.transform += ' translateX(-15px)';
        setTimeout(() => dragged.style.transform = dragged.style.transform.replace(' translateX(-15px)',''), 150);
        setTimeout(() => dragged.style.transform += ' translateX(15px)', 300);
        setTimeout(() => dragged.style.transform = dragged.style.transform.replace(' translateX(15px)',''), 450);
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
