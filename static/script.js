let userStatus = [];

// ==========================================
// DOHVAT KORISNIKA
// ==========================================

async function fetchData() {
  const response = await fetch("../instance/korisnici.json");

  if (!response.ok) {
    throw new Error("Ne mogu dohvatiti korisnike.");
  }

  return await response.json();
}

// ==========================================
// PROVJERA KORISNIČKOG KODA
// ==========================================

async function provjera() {
  const password = document.getElementById("password").value;

  if (!password) {
    console.log("Unesi svoj kod!");
    return null;
  }

  try {
    const data = await fetchData();

    const user = data.users.find(
      (user) => user.password === password
    );

    if (!user) {
      console.log("Neispravan kod!");
      return null;
    }

    const response = await fetch(
      `../instance/${encodeURIComponent(user.username)}.json`
    );

    if (!response.ok) {
      throw new Error("Ne mogu dohvatiti poklone.");
    }

    return await response.json();

  } catch (error) {
    console.error("Greška:", error);
    return null;
  }
}

// ==========================================
// HTML ELEMENTI
// ==========================================

const loginBtn = document.getElementById("login-btn");
const passwordInput = document.getElementById("password");
const giftBoxes = document.querySelectorAll(".gift-box");
const modal = document.getElementById("gift-modal");
const closeModal = document.getElementById("close-modal");
const christmasMusic = document.getElementById("christmasMusic");

// ==========================================
// PRIJAVA KORISNIKA
// ==========================================

async function handleLogin() {
  loginBtn.disabled = true;

  try {
    resetGiftBoxes();

    const userData = await provjera();

    if (userData !== null) {
      updateGiftBoxes(userData);
    }

  } finally {
    passwordInput.value = "";
    loginBtn.disabled = false;
  }
}

loginBtn.addEventListener("click", handleLogin);

passwordInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();

    if (!loginBtn.disabled) {
      handleLogin();
    }
  }
});

// ==========================================
// RESETIRANJE POKLONA
// ==========================================

function resetGiftBoxes() {
  giftBoxes.forEach((gift) => {
    gift.classList.remove(
      "otvoren",
      "selectedGift",
      "your_gift"
    );

    gift.classList.add("zatvoren");
    gift.onclick = null;
  });
}

// ==========================================
// OTVARANJE POKLONA
// ==========================================

function updateGiftBoxes(userData) {
  giftBoxes.forEach((gift, index) => {
    const poklon = userData.pokloni[index];

    if (!poklon) return;

    if (poklon.status === "otvoren") {
      gift.classList.remove("zatvoren");
      gift.classList.add("otvoren", "selectedGift");

      gift.onclick = () => {
        document.getElementById("gift-message").textContent =
          userData.poruka;

        configureGiftLink(userData);

        modal.showModal();
      };
    }
  });
}

// ==========================================
// KONFIGURACIJA DIGITALNOG POKLONA
// ==========================================

function configureGiftLink(userData) {
  const link = document.getElementById("stranicaLink");

  // Resetiranje prethodnih atributa
  link.removeAttribute("href");
  link.removeAttribute("download");
  link.removeAttribute("target");
  link.removeAttribute("rel");

  link.textContent = "";
  link.style.display = "none";

  // PDF dokument za preuzimanje
  if (userData.prezentacija) {
    link.textContent = "📥 Preuzmi svoj poklon";
    link.href = userData.prezentacija;
    link.download = "JavaScript_i_StayPilot.pdf";
  }

  // Poklon u obliku web stranice
  else if (userData.stranica) {
    link.textContent = "🎁 Otvori svoj poklon";
    link.href = userData.stranica;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }

  // Nema digitalnog poklona
  else {
    return;
  }

  styleGiftLink(link);
}

// ==========================================
// STILIZIRANJE GUMBA
// ==========================================

function styleGiftLink(link) {
  Object.assign(link.style, {
    display: "inline-block",
    backgroundColor: "#b91c1c",
    color: "#ffffff",
    padding: "14px 28px",
    borderRadius: "12px",
    textDecoration: "none",
    fontSize: "16px",
    fontWeight: "bold",
    textAlign: "center",
    marginTop: "20px",
    cursor: "pointer",
    border: "2px solid #d4af37",
    boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
    transition: "all 0.3s ease",
    transform: "scale(1)"
  });

  link.onmouseenter = () => {
    link.style.backgroundColor = "#dc2626";
    link.style.transform = "scale(1.05)";
  };

  link.onmouseleave = () => {
    link.style.backgroundColor = "#b91c1c";
    link.style.transform = "scale(1)";
  };
}

// ==========================================
// ANIMACIJE POKLONA
// ==========================================

giftBoxes.forEach((gift) => {
  gift.addEventListener("mouseenter", () => {
    if (gift.classList.contains("otvoren")) {
      gift.classList.add("your_gift");
    }
  });
});

// ==========================================
// ZATVARANJE MODALNOG PROZORA
// ==========================================

closeModal.addEventListener("click", () => {
  modal.close();
});

// ==========================================
// BOŽIĆNA GLAZBA
// ==========================================

christmasMusic.volume = 0.35;

async function startChristmasMusic() {
  try {
    await christmasMusic.play();

    document.removeEventListener(
      "click", startChristmasMusic
    );

    document.removeEventListener(
      "touchstart", startChristmasMusic
    );

    document.removeEventListener(
      "keydown", startChristmasMusic
    );

  } catch (error) {
    console.log("Glazba čeka interakciju korisnika.");
  }
}

document.addEventListener("click", startChristmasMusic);
document.addEventListener("touchstart", startChristmasMusic);
document.addEventListener("keydown", startChristmasMusic);

startChristmasMusic();