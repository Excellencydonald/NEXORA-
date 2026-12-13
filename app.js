
const pages = {
  home: {
    title: "Welcome to NEXORA",
    description: "Your connected digital experience starts here."
  },
  messages: {
    title: "Messages",
    description: "Your conversations will appear here."
  },
  discover: {
    title: "Discover",
    description: "Explore new people and communities."
  },
  ai: {
    title: "NEXORA AI",
    description: "Your intelligent assistant is coming soon."
  },
  calls: {
    title: "Calls",
    description: "Voice and video communication."
  },
  stories: {
    title: "Stories",
    description: "Discover and share moments."
  },
  profile: {
    title: "Your Profile",
    description: "Manage your NEXORA identity."
  }
};

const activityTitle = document.querySelector(".activity-panel h2");
const activityDescription = document.querySelector(".activity-panel p");
const navButtons = document.querySelectorAll(".bottom-nav button");
const featureButtons = document.querySelectorAll(".feature-card");

function navigateTo(page) {
  const selectedPage = pages[page];

  if (!selectedPage) return;

  activityTitle.textContent = selectedPage.title;
  activityDescription.textContent = selectedPage.description;

  navButtons.forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.page === page
    );
  });

  window.scrollTo({
    top: document.querySelector(".activity-panel").offsetTop - 100,
    behavior: "smooth"
  });
}

navButtons.forEach(button => {
  button.addEventListener("click", () => {
    navigateTo(button.dataset.page);
  });
});

featureButtons.forEach(button => {
  button.addEventListener("click", () => {
    navigateTo(button.dataset.page);
  });
});

document
  .getElementById("profileButton")
  .addEventListener("click", () => {
    navigateTo("profile");
  });

console.log("NEXORA Frontend initialized successfully.");
