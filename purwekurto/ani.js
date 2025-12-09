document.addEventListener("DOMContentLoaded", () => {
  const searchBar = document.querySelector(".search-bar");
  const toggleBtn = document.getElementById("search-toggle");
  const nav = document.querySelector("nav");
  const navbarRight = document.querySelector(".navbar-right");

  toggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    searchBar.classList.toggle("active");
    navbarRight.classList.toggle("search-active");
  });

  document.addEventListener("click", (e) => {
    if (!searchBar.contains(e.target) && !toggleBtn.contains(e.target)) {
      searchBar.classList.remove("active");
      navbarRight.classList.remove("search-active");
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  interact(".drag").draggable({
    inertia: true,
    modifiers: [
      interact.modifiers.restrictRect({
        restriction: 'parent',
        endOnly: true
      })
    ],
    listeners: {
      move(event) {
        const target = event.target;
        const parent = target.parentElement;
        const parentRect = parent.getBoundingClientRect();
        const targetRect = target.getBoundingClientRect();

        let x = (parseFloat(target.getAttribute("data-x")) || 0) + event.dx;
        y = 0;

        if (x < 0) x = 0;
        const maxX = parentRect.width - targetRect.width;
        if (x > maxX) x = maxX;

        target.style.transform = `translate(${x}px, ${y}px)`;
        target.setAttribute("data-x", x);
        target.setAttribute("data-y", y);
      },
      end(event) {
        if (!event.target.classList.contains("dropped")) {
          event.target.style.transform = "translate(0px, 0px)";
          event.target.setAttribute("data-x", 0);
          event.target.setAttribute("data-y", 0);
        }
      }
    }
  });

  // bikin point jadi dropzone
  interact(".point").dropzone({
    accept: ".drag",     // hanya terima .drag
    overlap: 0.5,        // minimal 50% masuk
    ondrop(event) {
      const dragEl = event.relatedTarget;
      dragEl.classList.add("dropped");

      // pindah slide
      window.location.href = "#pemantik";
      setTimeout(() => {
        dragEl.style.transform = 'translate(0px, 0px)'
        dragEl.setAttribute('data-x', 0)
        dragEl.setAttribute('data-y', 0)
      }, 800)
      
    }
  });
});

window.addEventListener("load", () => {
  const nav = document.querySelector("nav");
  const firstDiv = document.getElementById("awalancuy");
  const hoverArea = document.getElementById("hover-area");

  // State penanda posisi kursor
  let overNav = false;
  let overHover = false;

  // Helper: apakah sudah melewati div 1?
  const passedFirstSection = () => firstDiv.getBoundingClientRect().bottom < 0;

  // Helper show/hide
  const showNav = () => {
    nav.classList.add("show");
    nav.classList.remove("hidden");
  };
  const hideNav = () => {
    nav.classList.add("hidden");
    nav.classList.remove("show");
  };

  // Fade-in pertama kali
  setTimeout(showNav, 300);

  // Sembunyikan nav otomatis saat sudah melewati div 1
  window.addEventListener("scroll", () => {
    if (passedFirstSection()) {
      // Hanya sembunyikan jika tidak sedang “ditahan” kursor
      if (!overNav && !overHover) hideNav();
    } else {
      showNav();
    }
  });

  // Hover di area-atas: munculkan nav (tidak langsung sembunyi saat keluar)
  hoverArea.addEventListener("mouseenter", () => {
    overHover = true;
    showNav();
  });
  hoverArea.addEventListener("mouseleave", () => {
    overHover = false;
    maybeHide();
  });

  // Hover di nav: tahan nav tetap muncul
  nav.addEventListener("mouseenter", () => {
    overNav = true;
    showNav(); // pastikan tampil
  });
  nav.addEventListener("mouseleave", () => {
    overNav = false;
    maybeHide();
  });

  // Keputusan menyembunyikan nav hanya jika:
  // - sudah melewati div 1
  // - kursor tidak di hover-area dan tidak di nav
  function maybeHide() {
    if (passedFirstSection() && !overNav && !overHover) {
      hideNav();
    }
  }

  // (Opsional) dukungan tap di mobile: sentuh area atas untuk toggle muncul
  hoverArea.addEventListener("touchstart", () => {
    showNav();
    if (passedFirstSection()) {
      setTimeout(() => {
        if (!overNav) hideNav();
      }, 2500);
    }
  }, { passive: true });
});

document.addEventListener("DOMContentLoaded", () => {
  const targets = document.querySelectorAll(".picture1, .video2, .picture line, .teksMungil, #garisku, #garisWithArrow, .tombol-explore, .picKecil1, .picKecil2, .picKecil3, .picKecil4, .pic-rumah-isi2, .seluruh, .isi-konten-pemantik, .garis-pemantik2, .Teks-top, .Busana, .teks-awal, text, .garis-anim, .sejarah-rumah-konten, .garis-isi2, .garis-isi2-1, .surat");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("run");
      } else {
        entry.target.classList.remove("run");
      }
    });
  }, {
    threshold: 0.3
  });

  targets.forEach(el => observer.observe(el));
});

document.addEventListener("DOMContentLoaded", () => {
    // Data untuk kuliner
    const kulinerData = {
        'kerak-telor': {
            title: 'Kerak Telor',
            description: 'Perpaduan beras ketan, telur, ebi, dan serundeng kelapa dengan tekstur renyah dan gurih. Minuman rempah ini menghadirkan aroma harum alami dengan cita rasa yang menenangkan tubuh dan pikiran.',
            image: './aset/kerak-telor.jpg',
            categoryTop: '🍴Makanan',
            category1: 'Tradisional',
            category2: 'Aroma Arang',
            bgColor: '#FFFB8E',
            showButton: true,
            buttonLink: './game-makan/kerak/index.html'
        },
        'soto-betawi': {
            title: 'Soto Betawi',
            description: 'Kuah gurih santan dengan daging sapi dan kentang yang kaya rempah. Hidangan ini memanjakan lidah dengan rasa santan yang berpadu sempurna dengan keharuman bumbu tradisional.',
            image: './aset/soto-betawi.jpg',
            categoryTop: '🍴Makanan',
            category1: 'Kuah Santan',
            category2: 'Hangat',
            bgColor: '#F3CE8A',
            showButton: true,
            buttonLink: './game-makan/soto/index.html'
        },
        'nasi-ulam': {
            title: 'Nasi Ulam',
            description: 'Nasi beraroma rempah dengan taburan serundeng, kacang, dan lauk sederhana yang menggugah selera. Nasi hangat ini menghadirkan cita rasa autentik yang sederhana namun kaya, cocok disantap kapan saja.',
            image: './aset/nasi-ulam.jpeg',
            categoryTop: '🍴Makanan',
            category1: 'Rempah',
            category2: 'Harum',
            bgColor: '#F5E6D3',
            showButton: true,
            buttonLink: './game-makan/ulam/index.html'
        },
        'bir-pletok': {
            title: 'Bir Pletok',
            description: 'Minuman rempah jahe, serai, dan kayu secang dengan rasa hangat dan menyegarkan. Minuman ini memberikan sensasi yang menenangkan sekaligus kesegaran alami dari perpaduan rempah pilihan.',
            image: './aset/bir-pletok.jpg',
            categoryTop: '🥤Minuman',
            category1: 'Tanpa Alkohol',
            category2: 'Hangat',
            bgColor: '#E48080',
            showButton: true,
            buttonLink: './game-makan/bir/index.html'
        },
        'selendang-mayang': {
            title: 'Selendang Mayang',
            description: 'Potongan kenyal berwarna-warni dari tepung beras dengan sirup gula merah dan santan yang segar. Camilan manis ini menghadirkan perpaduan rasa legit gula merah dan gurih lembut santan dalam setiap suapan.',
            image: './aset/selendang-mayang.jpg',
            categoryTop: '🥤Minuman',
            category1: 'Dingin',
            category2: 'Segar',
            bgColor: '#E8CFCF',
            showButton: true,
            buttonLink: './game-makan/selendang/index.html'
        },
    };

    const foodCards = document.querySelectorAll('.food');
    const mainImage = document.getElementById('main-kuliner-img');
    const mainTitle = document.getElementById('main-kuliner-title');
    const mainDescription = document.getElementById('main-kuliner-desc');
    const mainCategoryTop = document.getElementById('main-category-top');
    const mainCategory1 = document.getElementById('main-category-1');
    const mainCategory2 = document.getElementById('main-category-2');
    const mainButton = document.getElementById('main-button');
    const mainAtas = document.querySelector('.atas');

    // Fungsi untuk mengubah konten utama
    function updateMainContent(foodId) {
        const data = kulinerData[foodId];
        if (data) {
            mainImage.src = data.image;
            mainTitle.textContent = data.title;
            mainDescription.textContent = data.description;
            mainCategoryTop.textContent = data.categoryTop;
            mainCategory1.textContent = data.category1;
            mainCategory2.textContent = data.category2;
            mainAtas.style.backgroundColor = data.bgColor;

            // Update button link dan visibility
            if (data.showButton) {
                mainButton.style.display = 'flex';
                mainButton.href = data.buttonLink;
            } else {
                mainButton.style.display = 'none';
            }
        }
    }

    // Tambahkan event listener untuk setiap card
    foodCards.forEach(card => {
        card.addEventListener('click', () => {
            const foodId = card.getAttribute('data-food-id');
            updateMainContent(foodId);

            // reset semua card kecil
            foodCards.forEach(c => c.classList.remove('active'));

            // tandai card kecil yang dipilih
            card.classList.add('active');
        });
    });
    updateMainContent('kerak-telor');
    document.querySelector('.food[data-food-id="kerak-telor"]').classList.add('active');
});

const pairs = document.querySelectorAll(".pair");
    pairs.forEach(pair => {
      const cards = pair.querySelectorAll(".card");
      cards.forEach(card => {
        card.addEventListener("click", () => {
          cards.forEach(c => c.classList.remove("active"));
          card.classList.add("active");
        });
      });

      const gambar = document.querySelector(".surat");
      const teks = document.querySelector(".teks-busana");
      const teks1 = document.querySelector(".teks-samping-busana2")

      gambar.addEventListener("click", () => {
        teks.classList.add("run");
        teks1.classList.add("run");
        gambar.classList.add("hidden");
  });
});

const searchBox = document.getElementById("searchBox");

// Simpan original text setiap paragraf sebelum pencarian
const paragraphs = document.querySelectorAll(".awalan h1, .awalan h2, .pemantik h1, .pemantik h2, .pemantik p, .RumahAdat h1, .RumahAdat h2, .RumahAdat p, .RumahAdat a, .seluruh-busana h1, .seluruh-busana h2, .seluruh-busana p, .Kuliner h1, .Kuliner h2, .Kuliner p");
paragraphs.forEach(p => {
  p.originalText = p.innerHTML;  // simpan versi asli ke properti custom
});
function removeAllHighlights() {
  paragraphs.forEach(p => {
    p.innerHTML = p.originalText; // kembalikan isi paragraf ke versi asli
  });
}
searchBox.addEventListener("input", () => {
  const query = searchBox.value.toLowerCase();
  
  removeAllHighlights();  // Hapus semua highlight dulu
  if (!query) return;
  paragraphs.forEach(p => {
    if (p.textContent.toLowerCase().includes(query)) {
      const regex = new RegExp(`(${query})`, "gi");
      p.innerHTML = p.textContent.replace(regex, `<span class="highlight">$1</span>`);
      p.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger");
  const navbarRight = document.querySelector(".navbar-right");
  const navLinks = document.querySelectorAll(".teksNav a");

  // Toggle menu
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navbarRight.classList.toggle("active");
  });

  // Close menu when clicking nav links
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navbarRight.classList.remove("active");
    });
  });

  // Close menu when clicking outside
  document.addEventListener("click", (e) => {
    if (!navbarRight.contains(e.target) && !hamburger.contains(e.target)) {
      hamburger.classList.remove("active");
      navbarRight.classList.remove("active");
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
    // Data untuk busana
    const busanaData = {
        'baju-encim': {
            title: 'Baju Encim',
            description: 'Busana anggun bercorak floral, kebaya tipis yang dipadukan dengan kain batik atau sarung.',
            category: '👚Busana Adat',
            tag1: 'Elegan',
            tag2: 'Anggun',
            bgColor: '#F5E6D3',
            modelLink: 'https://edu.assemblrworld.com/creation/-yYdRxA7p4PS4yQfcwgS?utm_medium=share%2520creation%2520dialog&utm_campaign=shortenurl'
        },
        'baju-demang': {
            title: 'Baju Demang',
            description: 'Busana pria dengan model jas tutup, celana panjang, serta dilengkapi kain batik atau sarung yang disampirkan.',
            category: '🧥Busana Adat',
            tag1: 'Gagah',
            tag2: 'Berwibawa',
            bgColor: '#B8B8B8',
            modelLink: 'https://studio.assemblrworld.com/creation/-6nQ7wyXwZfYdlAFGpdf?utm_source=webeditor&utm_medium=share%20creation%20dialog&utm_campaign=shortenurl&owner=S7cnbu0Kwug0EuROPrOyhJnOxIJ3'
        },
        'baju-pangsi': {
            title: 'Baju Pangsi',
            description: 'Busana tradisional Betawi untuk pria berupa atasan longgar dan celana komprang berwarna hitam.',
            category: '🧥Busana Adat',
            tag1: 'Tangguh',
            tag2: 'Wibawa',
            bgColor: '#F48686',
            modelLink: 'https://studio.assemblrworld.com/creation/-66cnRT2ubRoq9w7YxEp?utm_source=webeditor&utm_medium=share%20creation%20dialog&utm_campaign=shortenurl&owner=S7cnbu0Kwug0EuROPrOyhJnOxIJ3'
        },
        'baju-sadariah': {
            title: 'Baju Sadariah',
            description: 'Busana kemeja putih sederhana yang dipadukan dengan celana panjang, sarung yang diselempangkan di leher.',
            category: '🧥Busana Adat',
            tag1: 'Sederhana',
            tag2: 'Khas',
            bgColor: '#F9F9F9',
            modelLink: 'https://studio.assemblrworld.com/creation/-oFnSodQG7LKvmeWHkZE?utm_source=webeditor&utm_medium=share%20creation%20dialog&utm_campaign=shortenurl&owner=0kkF59vnxggXWWRXDRWvDZLS0iF2'
        }
    };

    // Tambahkan event listener untuk tombol lihat 3D
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        const button = card.querySelector('.tombol-lihat a');
        const busanaType = card.querySelector('.kiri h1').textContent.toLowerCase().replace(/\s+/g, '-');
        
        if (button && busanaData[busanaType]) {
            button.href = busanaData[busanaType].modelLink;
            button.target = "_blank"; // Buka di tab baru
        }
    });
});

