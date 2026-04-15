// ===== Seznam filmů pro stránku =====
const allMovies = [
  { image: "images/avengers.jpg", name: "Avengers", category: "action" },
  { image: "images/batman.webp", name: "Batman", category: "action" },
  { image: "images/extraction.jpeg", name: "Extraction", category: "action" },
  {
    image: "images/mission-impossible.jpeg",
    name: "Mission Impossible",
    category: "action",
  },
  {
    image: "images/bugs-life.jpeg",
    name: "A Bug's Life",
    category: "animated",
  },
  { image: "images/coco.jpeg", name: "Coco", category: "animated" },
  { image: "images/inside-out.jpeg", name: "Inside Out", category: "animated" },
  { image: "images/moana.jpeg", name: "Moana", category: "adventure" },
  {
    image: "images/kungfu-panda.jpg",
    name: "Kung Fu Panda",
    category: "adventure",
  },
  {
    image: "images/the-incredibles.jpeg",
    name: "The Incredibles",
    category: "adventure",
  },
  { image: "images/flash.jpeg", name: "The Flash", category: "action" },
];

// ===== Reference na prvky stránky =====
const gallery = document.getElementById("movies-gallery");
const filter = document.getElementById("movies-filter");

// Podle zvolené kategorie vykreslí odpovídající filmy
function renderMovies(category) {
  const filteredMovies =
    category === "all"
      ? allMovies
      : allMovies.filter((movie) => movie.category === category);

  gallery.innerHTML = "";

  filteredMovies.forEach(({ image, name, category }) => {
    const movieCard = document.createElement("article");
    movieCard.className = "movie-card";

    const img = document.createElement("img");
    img.src = image;
    img.alt = `${name} (${category})`;

    movieCard.appendChild(img);
    gallery.appendChild(movieCard);
  });
}

renderMovies("all");

filter.addEventListener("change", ({ target }) => {
  renderMovies(target.value);
});
