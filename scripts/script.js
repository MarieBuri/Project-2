// ===== Obsah hlavní stránky =====
const pageData = {
  logo: "images/netflix-logo.png",
  registerText: "Registrace",
  title: "Neomezené sledování filmů, TV pořadů a dalšího obsahu",
  subtitle: "Už od 239 Kč. Zrušte kdykoliv.",
  description:
    "Jste připraveni se dívat? Pro vytvoření nebo obnovení členství zadejte e-mail.",
  emailPlaceholder: "E-mailová adresa",
  cta: "Začít",
  moreMoviesText: "Najít další filmy",
  footerColumns: [
    [
      "Často kladené dotazy",
      "Vztahy s investory",
      "Jak se dívat",
      "Podnikové informace",
      "Právní oznámení",
    ],
    [
      "Centrum zákaznické podpory",
      "Kariéra",
      "Podmínky používání",
      "Kontaktujte nás",
      "Uvádí jedině Netflix",
    ],
    [
      "Účet",
      "Uplatněte dárkové poukazy",
      "Soukromí",
      "Test rychlosti",
      "Reklamy",
    ],
    [
      "Pro média",
      "Koupit dárkové poukazy",
      "Nastavení souborů cookie",
      "Právní záruka",
    ],
  ],
};

// ===== Obrázky filmů pro úvodní přehled =====
const featuredMovies = [
  { image: "images/avengers.jpg", name: "Avengers", category: "Akční" },
  {
    image: "images/bugs-life.jpeg",
    name: "A Bug's Life",
    category: "Animovaný",
  },
  { image: "images/batman.webp", name: "Batman", category: "Dobrodružný" },
];

const app = document.getElementById("app");

// ===== Vykreslení struktury hlavní stránky =====
app.innerHTML = `
  <section class="hero">
    <header class="header">
      <nav class="top-nav" aria-label="Hlavní navigace">
        <a class="nav-brand" href="index.html">
          <img class="logo" src="${pageData.logo}" alt="Netflix" />
        </a>

        <button class="register-btn" id="register-btn">${pageData.registerText}</button>
      </nav>
    </header>

    <main class="hero-content">
      <div class="content-box">
        <h1>${pageData.title}</h1>
        <p class="subtitle">${pageData.subtitle}</p>
        <p class="description">${pageData.description}</p>

        <form class="signup-form" id="signup-form">
          <input
            class="email-input"
            id="email"
            type="email"
            placeholder="${pageData.emailPlaceholder}"
            required
          />
          <button class="start-btn" type="submit">${pageData.cta}</button>
        </form>

        <p class="feedback" id="feedback"></p>
      </div>
    </main>
  </section>

  <section class="movies-section" id="movies">
    <div class="movies-container">
      <div class="movies-grid" id="movies-grid"></div>
      <button class="more-movies-btn" id="more-movies-btn">${pageData.moreMoviesText}</button>
    </div>
  </section>

  <footer class="footer-section">
    <div class="footer-container">
      <div class="footer-links">
        ${pageData.footerColumns
          .map(
            (column) => `
              <div class="footer-column">
                ${column
                  .map((link) => `<a href="#" class="footer-link">${link}</a>`)
                  .join("")}
              </div>
            `,
          )
          .join("")}
      </div>
    </div>
  </footer>

  <button class="scroll-top-btn" id="scroll-top-btn" aria-label="Zpět nahoru">
    <i class="fa-regular fa-circle-up"></i>
  </button>
`;

// ===== Reference na interaktivní prvky =====
const form = document.getElementById("signup-form");
const emailInput = document.getElementById("email");
const feedback = document.getElementById("feedback");
const registerButton = document.getElementById("register-btn");
const moviesGrid = document.getElementById("movies-grid");
const moreMoviesButton = document.getElementById("more-movies-btn");
const scrollTopButton = document.getElementById("scroll-top-btn");
const heroSection = document.querySelector(".hero");

function setFeedbackState(text, success) {
  feedback.textContent = text;
  feedback.classList.remove("error", "success");
  feedback.classList.add(success ? "success" : "error");
}

// Vykreslí obrázky filmů do druhé sekce
function renderMovies() {
  moviesGrid.innerHTML = "";

  featuredMovies.forEach(({ image, name, category }) => {
    const card = document.createElement("article");
    card.className = "movie-card";

    const img = document.createElement("img");
    img.src = image;
    img.alt = `${name} (${category})`;

    card.appendChild(img);
    moviesGrid.appendChild(card);
  });
}

renderMovies();

// ===== Obsluha tlačítek, scrollu a formuláře =====
registerButton.addEventListener("click", () => {
  window.location.href = "register.html";
});

moreMoviesButton.addEventListener("click", () => {
  window.location.href = "movies.html";
});

window.addEventListener("scroll", () => {
  if (window.scrollY > 220) {
    scrollTopButton.classList.add("visible");
    return;
  }

  scrollTopButton.classList.remove("visible");
});

scrollTopButton.addEventListener("click", () => {
  heroSection.scrollIntoView({ behavior: "smooth" });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const email = emailInput.value.trim();

  if (!email) {
    setFeedbackState("Zadej prosím svůj e-mail.", false);
    return;
  }

  if (!isValidEmail(email)) {
    setFeedbackState("E-mailová adresa není ve správném formátu.", false);
    return;
  }

  setFeedbackState(`Skvělé! Pokračujeme s adresou: ${email}`, true);
  emailInput.value = "";
});
