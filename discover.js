
const discoverSearch = document.getElementById("discoverSearch");
const discoverGrid = document.getElementById("discoverGrid");
const emptyMessage = document.getElementById("emptyMessage");

const tabs = document.querySelectorAll(".tab");
const cards = document.querySelectorAll(".discover-card");

let activeCategory = "all";

function filterDiscover() {
  const searchValue = discoverSearch.value.toLowerCase().trim();
  let visibleCount = 0;

  cards.forEach(card => {
    const category = card.dataset.category;
    const content = card.textContent.toLowerCase();

    const matchesCategory =
      activeCategory === "all" || category === activeCategory;

    const matchesSearch = content.includes(searchValue);

    const visible = matchesCategory && matchesSearch;

    card.hidden = !visible;

    if (visible) visibleCount++;
  });

  emptyMessage.hidden = visibleCount !== 0;
}

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(item => item.classList.remove("active"));

    tab.classList.add("active");

    activeCategory = tab.dataset.category;

    filterDiscover();
  });
});

discoverSearch.addEventListener("input", filterDiscover);

document.querySelectorAll(".follow-button").forEach(button => {
  button.addEventListener("click", () => {
    const isFollowing = button.dataset.following === "true";

    button.dataset.following = String(!isFollowing);

    button.textContent = isFollowing ? "Follow" : "Following";
  });
});

document.querySelectorAll(".explore-button").forEach(button => {
  button.addEventListener("click", () => {
    const card = button.closest(".discover-card");
    const topic = card.querySelector("h3").textContent;

    alert(
      topic + " content will become available when NEXORA's content system is connected."
    );
  });
});

document.querySelectorAll(".discover-card").forEach(card => {
  const button = card.querySelector(".follow-button");

  if (button && button.textContent === "Join Community") {
    button.addEventListener("click", () => {
      const joined = button.dataset.joined === "true";

      button.dataset.joined = String(!joined);
      button.textContent = joined ? "Join Community" : "Joined";
    });
  }
});

filterDiscover();

console.log("NEXORA Discover initialized.");
