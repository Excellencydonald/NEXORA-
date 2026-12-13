
const storyViewer = document.getElementById("storyViewer");
const viewerText = document.getElementById("viewerText");
const closeViewer = document.getElementById("closeViewer");

const photoButton = document.getElementById("photoStoryButton");
const videoButton = document.getElementById("videoStoryButton");
const textButton = document.getElementById("textStoryButton");

const photoInput = document.getElementById("photoInput");
const videoInput = document.getElementById("videoInput");

const storiesGrid = document.getElementById("storiesGrid");

let currentPreviewUrl = null;

function openStory(text) {
  viewerText.textContent = text;
  storyViewer.hidden = false;
}

function closeStory() {
  storyViewer.hidden = true;

  if (currentPreviewUrl) {
    URL.revokeObjectURL(currentPreviewUrl);
    currentPreviewUrl = null;
  }

  viewerText.textContent = "";
}

closeViewer.addEventListener("click", closeStory);

storyViewer.addEventListener("click", (event) => {
  if (event.target === storyViewer) {
    closeStory();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !storyViewer.hidden) {
    closeStory();
  }
});

// Open sample stories
storiesGrid.addEventListener("click", (event) => {
  const storyCard = event.target.closest(".story-card");

  if (!storyCard) return;

  const storyText = storyCard.dataset.story;

  if (storyText) {
    openStory(storyText);
  }
});

// Select a photo
photoButton.addEventListener("click", () => {
  photoInput.click();
});

// Select a video
videoButton.addEventListener("click", () => {
  videoInput.click();
});

// Preview selected photo locally
photoInput.addEventListener("change", () => {
  const file = photoInput.files[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("Please select a valid image.");
    photoInput.value = "";
    return;
  }

  showMediaPreview(file, "image");
});

// Preview selected video locally
videoInput.addEventListener("change", () => {
  const file = videoInput.files[0];

  if (!file) return;

  if (!file.type.startsWith("video/")) {
    alert("Please select a valid video.");
    videoInput.value = "";
    return;
  }

  showMediaPreview(file, "video");
});

function showMediaPreview(file, type) {
  closeStory();

  currentPreviewUrl = URL.createObjectURL(file);

  viewerText.textContent = "";

  const media = document.createElement(type);

  media.src = currentPreviewUrl;
  media.controls = true;
  media.autoplay = false;
  media.className = "local-story-media";

  if (type === "image") {
    media.alt = "Selected story preview";
  }

  const notice = document.createElement("p");
  notice.className = "preview-notice";
  notice.textContent =
    "Local preview only. This story has not been uploaded or shared.";

  const previewContent = storyViewer.querySelector(".viewer-content");

  previewContent.replaceChildren(media, notice);

  storyViewer.hidden = false;
}

// Create a text story preview
textButton.addEventListener("click", () => {
  const storyText = prompt("Write your story:");

  if (storyText === null) return;

  const cleanedText = storyText.trim();

  if (!cleanedText) {
    alert("Please write something first.");
    return;
  }

  if (cleanedText.length > 500) {
    alert("Your story must be 500 characters or fewer.");
    return;
  }

  openStory(cleanedText);

  const notice = document.createElement("p");
  notice.className = "preview-notice";
  notice.textContent =
    "Text story preview only. It has not been published.";

  storyViewer.querySelector(".viewer-content").appendChild(notice);
});

// Restore the normal viewer after media previews
function resetViewer() {
  const previewContent = storyViewer.querySelector(".viewer-content");
  previewContent.replaceChildren(viewerText);
}

closeViewer.addEventListener("click", resetViewer);

// Initial setup
resetViewer();

console.log("NEXORA Stories frontend loaded.");
