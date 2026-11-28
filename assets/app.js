
document.addEventListener("DOMContentLoaded", function () {
  // Tanggal otomatis dalam Bahasa Indonesia
  const today = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(new Date());

  document.querySelectorAll("[data-today], #today").forEach(function (el) {
    el.textContent = today;
  });

  // Menu navigasi untuk iPhone
  const menuButton = document.querySelector(".menu-toggle");
  const sidebar = document.querySelector(".sidebar");

  if (menuButton && sidebar) {
    menuButton.setAttribute("aria-expanded", "false");

    menuButton.addEventListener("click", function () {
      const isOpen = sidebar.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    // Tutup menu setelah memilih halaman
    sidebar.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        sidebar.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
      });
    });

    // Tutup menu ketika mengetuk area di luar menu
    document.addEventListener("click", function (event) {
      if (
        sidebar.classList.contains("open") &&
        !sidebar.contains(event.target) &&
        !menuButton.contains(event.target)
      ) {
        sidebar.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Membaca data penyimpanan browser
  function readLocalData(key) {
    try {
      const data = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(data) ? data : [];
    } catch (error) {
      return [];
    }
  }

  // Menghitung proyek
  const projects = readLocalData("davdesign_projects");

  const projectCount = document.getElementById("projectCount");
  if (projectCount) {
    projectCount.textContent = projects.length;
  }

  const pc = document.getElementById("pc");
  if (pc) {
    pc.textContent = projects.length;
  }

  // Menghitung karakter yang tersimpan
  const characters = readLocalData("davdesign_characters");

  const cc = document.getElementById("cc");
  if (cc) {
    cc.textContent = characters.length;
  }

});
