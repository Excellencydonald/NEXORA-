
const pageLinks = {
  home: "./index.html",
  messages: "./messages.html",
  discover: "./discover.html",
  ai: "./ai.html",
  calls: "./calls.html",
  stories: "./stories.html",
  profile: "./profile.html"
};

function navigateTo(page) {
  const destination = pageLinks[page];

  if (!destination) return;

  window.location.href = destination;
}

// Bottom navigation
document.querySelectorAll(".bottom-nav button").forEach(button => {
  button.addEventListener("click", () => {
    navigateTo(button.dataset.page);
  });
});

// Dashboard feature cards
document.querySelectorAll(".feature-card[data-page]").forEach(card => {
  card.addEventListener("click", () => {
    navigateTo(card.dataset.page);
  });
});

console.log("NEXORA navigation initialized successfully.");
