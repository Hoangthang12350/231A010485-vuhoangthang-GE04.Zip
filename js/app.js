// ===== DATA =====
const movies = [
  {
    title: "Inception",
    year: 2010,
    genres: ["Hành động", "Khoa học viễn tưởng", "Phiêu lưu"],
    poster: "images/img1.jpg",
    description: "Giấc mơ trong giấc mơ.",
    director: "Christopher Nolan",
    actors: "Leonardo DiCaprio"
  },
  {
    title: "Interstellar",
    year: 2014,
    genres: ["Khoa học viễn tưởng", "Phiêu lưu", "Chính kịch"],
    poster: "images/img2.jpg",
    description: "Du hành xuyên không gian và thời gian.",
    director: "Christopher Nolan",
    actors: "Matthew McConaughey"
  },
  {
    title: "The Dark Knight",
    year: 2008,
    genres: ["Hành động", "Tội phạm", "Chính kịch"],
    poster: "images/img3.jpg",
    description: "Cuộc đối đầu Batman và Joker.",
    director: "Christopher Nolan",
    actors: "Christian Bale"
  },
  {
    title: "Avengers: Endgame",
    year: 2019,
    genres: ["Hành động", "Siêu anh hùng", "Phiêu lưu"],
    poster: "images/img4.jpg",
    description: "Trận chiến cuối cùng của Avengers.",
    director: "Anthony Russo",
    actors: "Robert Downey Jr."
  },
  {
    title: "Spider-Man: No Way Home",
    year: 2021,
    genres: ["Hành động", "Siêu anh hùng", "Phiêu lưu"],
    poster: "images/img5.jpg",
    description: "Đa vũ trụ Spider-Man.",
    director: "Jon Watts",
    actors: "Tom Holland"
  },
  {
    title: "Joker",
    year: 2019,
    genres: ["Tâm lý", "Tội phạm", "Chính kịch"],
    poster: "images/img6.jpg",
    description: "Nguồn gốc phản diện Joker.",
    director: "Todd Phillips",
    actors: "Joaquin Phoenix"
  },
  {
    title: "Parasite",
    year: 2019,
    genres: ["Tâm lý", "Kịch tính"],
    poster: "images/img7.jpg",
    description: "Khoảng cách giàu nghèo.",
    director: "Bong Joon-ho",
    actors: "Song Kang-ho"
  },
  {
    title: "Titanic",
    year: 1997,
    genres: ["Tình cảm", "Thảm họa", "Chính kịch"],
    poster: "images/img8.jpg",
    description: "Chuyện tình bi kịch trên Titanic.",
    director: "James Cameron",
    actors: "Leonardo DiCaprio"
  },
  {
    title: "The Matrix",
    year: 1999,
    genres: ["Hành động", "Khoa học viễn tưởng"],
    poster: "images/IMG9.jpg",
    description: "Thế giới giả lập Matrix.",
    director: "Wachowski",
    actors: "Keanu Reeves"
  },
  {
    title: "Forrest Gump",
    year: 1994,
    genres: ["Chính kịch", "Hài hước", "Tình cảm"],
    poster: "images/img10.jpg",
    description: "Cuộc đời kỳ lạ của Forrest.",
    director: "Robert Zemeckis",
    actors: "Tom Hanks"
  },
  {
    title: "Gladiator",
    year: 2000,
    genres: ["Hành động", "Chính kịch", "Lịch sử"],
    poster: "images/img11.jpg",
    description: "Đấu sĩ La Mã.",
    director: "Ridley Scott",
    actors: "Russell Crowe"
  },
  {
    title: "Coco",
    year: 2017,
    genres: ["Hoạt hình", "Gia đình", "Âm nhạc"],
    poster: "images/img12.jpg",
    description: "Hành trình ở thế giới linh hồn.",
    director: "Lee Unkrich",
    actors: "Anthony Gonzalez"
  },
  {
    title: "Up",
    year: 2009,
    genres: ["Hoạt hình", "Phiêu lưu", "Gia đình"],
    poster: "images/img13.jpg",
    description: "Ngôi nhà bay.",
    director: "Pete Docter",
    actors: "Ed Asner"
  },
  {
    title: "Your Name",
    year: 2016,
    genres: ["Hoạt hình", "Tình cảm", "Giả tưởng"],
    poster: "images/img14.jpg",
    description: "Hoán đổi thân xác.",
    director: "Makoto Shinkai",
    actors: "Ryunosuke Kamiki"
  },
  {
    title: "Train to Busan",
    year: 2016,
    genres: ["Kinh dị", "Hành động", "Giật gân"],
    poster: "images/img15.jpg",
    description: "Zombie trên tàu hỏa.",
    director: "Yeon Sang-ho",
    actors: "Gong Yoo"
  },
  
];


// ===== RENDER MOVIES =====
const movieList = document.getElementById("movieList");

function renderMovies(list) {
  movieList.innerHTML = "";
  list.forEach(movie => {
    const card = document.createElement("div");
    card.className = "movie-card";
    card.innerHTML = `
      <img src="${movie.poster}">
      <h4>${movie.title}</h4>
      <p>${movie.year}</p>
    `;
    card.onclick = () => openModal(movie);
    movieList.appendChild(card);
  });
}

// ===== GENRE FILTER =====
const genreBox = document.getElementById("genreFilters");

const allGenres = [...new Set(movies.flatMap(m => m.genres))];

allGenres.forEach(g => {
  const label = document.createElement("label");
  label.innerHTML = `
    <input type="checkbox" value="${g}"> ${g}
  `;
  genreBox.appendChild(label);
  genreBox.appendChild(document.createElement("br"));
});

// ===== FILTER LOGIC =====
const searchInput = document.getElementById("searchInput");

function filterMovies() {
  const keyword = searchInput.value.toLowerCase();
  const checkedGenres = [...document.querySelectorAll(
    "#genreFilters input:checked"
  )].map(i => i.value);

  let result = movies.filter(m =>
    m.title.toLowerCase().includes(keyword)
  );

  if (checkedGenres.length) {
    result = result.filter(m =>
      checkedGenres.some(g => m.genres.includes(g))
    );
  }

  renderMovies(result);
}

// ===== DEBOUNCE =====
let debounceTimer;
searchInput.addEventListener("input", () => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(filterMovies, 400);
});

genreBox.addEventListener("change", filterMovies);

// ===== MODAL =====
const modal = document.getElementById("modal");

function openModal(movie) {
  modal.classList.remove("hidden");
  modalPoster.src = movie.poster;
  modalTitle.textContent = movie.title;
  modalYear.textContent = movie.year;
  modalGenres.textContent = movie.genres.join(", ");
  modalDescription.textContent = movie.description;
  modalDirector.textContent = movie.director;
  modalActors.textContent = movie.actors;
}

document.getElementById("closeModal").onclick = () =>
  modal.classList.add("hidden");

// ===== DARK MODE =====
const toggle = document.getElementById("themeToggle");

toggle.onclick = () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme",
    document.body.classList.contains("dark") ? "dark" : "light"
  );
};

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

// INIT
renderMovies(movies);
