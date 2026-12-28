const liveShows = [
  {
    title: "City After Dark",
    creator: "Mira Lane",
    viewers: "8.2K",
    image: "./assets/city.svg",
    avatar: "./assets/avatar-1.svg"
  },
  {
    title: "Inside the Wild",
    creator: "North Studio",
    viewers: "5.7K",
    image: "./assets/wild.svg",
    avatar: "./assets/avatar-2.svg"
  },
  {
    title: "Form & Flow",
    creator: "Elio Martins",
    viewers: "3.1K",
    image: "./assets/architecture.svg",
    avatar: "./assets/avatar-3.svg"
  }
];

const trending = [
  ["The Last Horizon", "Atlas Films", "18:24", "./assets/wild.svg"],
  ["Concrete Dreams", "Studio Mono", "42:08", "./assets/architecture.svg"],
  ["Blue Hours", "Noah + Film", "24:16", "./assets/blue.svg"],
  ["Almost Human", "Field Notes", "36:51", "./assets/portrait.svg"],
  ["Quiet Matter", "Form / Lab", "19:03", "./assets/interior.svg"],
  ["Into the North", "Wild Frame", "51:20", "./assets/north.svg"]
];

const collections = [
  ["DOCUMENTARY", "Voices of the Wild", "./assets/wild.svg"],
  ["DESIGN", "Objects with Soul", "./assets/interior.svg"],
  ["CULTURE", "Cities in Motion", "./assets/city.svg"]
];

document.getElementById("liveGrid").innerHTML = liveShows.map(show => `
  <article class="live-card">
    <img src="${show.image}" alt="${show.title}" />
    <div class="live-badge"><i></i> LIVE</div>
    <span class="viewer-count">● ${show.viewers}</span>
    <div class="live-info">
      <div><h3>${show.title}</h3><p>${show.creator}</p></div>
      <img class="live-avatar" src="${show.avatar}" alt="" />
    </div>
  </article>
`).join("");

document.getElementById("trendingGrid").innerHTML = trending.map(([title, creator, duration, image]) => `
  <article class="video-card">
    <div class="thumb">
      <img src="${image}" alt="${title}" />
      <span class="duration">${duration}</span>
    </div>
    <h3>${title}</h3>
    <p>${creator} · 128K views</p>
  </article>
`).join("");

document.getElementById("collectionGrid").innerHTML = collections.map(([kicker, title, image]) => `
  <article class="collection-card">
    <img src="${image}" alt="${title}" />
    <div><span>${kicker}</span><h3>${title}</h3></div>
  </article>
`).join("");

const toast = document.getElementById("toast");
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

document.querySelectorAll(".nav-item").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    document.querySelector(".main-nav").classList.remove("open");
    document.getElementById("navToggle").setAttribute("aria-expanded", "false");

    const destinations = { Discover: "featured", Browse: "trending", Following: "live" };
    if (destinations[button.dataset.view]) {
      document.getElementById(destinations[button.dataset.view])?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

document.getElementById("navToggle").addEventListener("click", event => {
  const nav = document.querySelector(".main-nav");
  const isOpen = nav.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".rail-button[data-scroll]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".rail-button").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    document.getElementById(button.dataset.scroll)?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

document.getElementById("addHero").addEventListener("click", event => {
  event.currentTarget.classList.toggle("active");
  showToast(event.currentTarget.classList.contains("active") ? "Added to watchlist" : "Removed from watchlist");
});

const modal = document.getElementById("playerModal");
document.getElementById("playHero").addEventListener("click", () => {
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
});
document.getElementById("testVideoLink").addEventListener("click", () => {
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.getElementById("testVideo").play().catch(() => {});
});
document.getElementById("closePlayer").addEventListener("click", () => {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.getElementById("testVideo").pause();
});
modal.addEventListener("click", event => {
  if (event.target === modal) document.getElementById("closePlayer").click();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.getElementById("testVideo").pause();
  }
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    document.getElementById("searchInput").focus();
  }
});

const trendGrid = document.getElementById("trendingGrid");
document.getElementById("trendNext").addEventListener("click", () => trendGrid.scrollBy({ left: trendGrid.clientWidth * .75, behavior: "smooth" }));
document.getElementById("trendPrev").addEventListener("click", () => trendGrid.scrollBy({ left: -trendGrid.clientWidth * .75, behavior: "smooth" }));

document.querySelector(".notification-button").addEventListener("click", () => showToast("You're all caught up"));
document.querySelectorAll(".video-card, .live-card, .collection-card").forEach(card => {
  card.addEventListener("click", () => {
    const title = card.querySelector("h3")?.textContent;
    if (title) document.querySelector(".modal-info h3").textContent = title;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });
});