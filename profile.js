
const profileForm = document.getElementById("profileForm");

const displayName = document.getElementById("displayName");
const username = document.getElementById("username");
const bio = document.getElementById("bio");

const profileName = document.getElementById("profileName");
const profileUsername = document.getElementById("profileUsername");
const profileInitial = document.getElementById("profileInitial");

const profilePicture = document.getElementById("profilePicture");
const profileImageInput = document.getElementById("profileImageInput");

const editButton = document.getElementById("editProfileButton");
const cancelButton = document.getElementById("cancelEditButton");
const formActions = document.getElementById("formActions");
const profileMessage = document.getElementById("profileMessage");

const STORAGE_KEY = "nexora_profile_v1";

let editing = false;
let currentImageUrl = null;
let originalData = {};

const defaultProfile = {
  displayName: "NEXORA User",
  username: "username",
  bio: "",
  image: ""
};

function getProfile() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return { ...defaultProfile };

    const parsed = JSON.parse(saved);

    return {
      ...defaultProfile,
      ...parsed,
      image: ""
    };
  } catch (error) {
    console.error("Could not load profile:", error);
    return { ...defaultProfile };
  }
}

function updateProfileDisplay(data) {
  profileName.textContent = data.displayName || "NEXORA User";

  profileUsername.textContent = data.username
    ? "@" + data.username
    : "@username";

  profileInitial.textContent =
    (data.displayName || "N").trim().charAt(0).toUpperCase() || "N";

  displayName.value = data.displayName;
  username.value = data.username;
  bio.value = data.bio;
}

function showMessage(message) {
  profileMessage.textContent = message;
}

function setEditing(enabled) {
  editing = enabled;

  displayName.disabled = !enabled;
  username.disabled = !enabled;
  bio.disabled = !enabled;

  formActions.hidden = !enabled;
  editButton.hidden = enabled;

  if (enabled) {
    displayName.focus();
  }
}

function startEditing() {
  const data = getProfile();

  originalData = {
    displayName: data.displayName,
    username: data.username,
    bio: data.bio
  };

  showMessage("");
  setEditing(true);
}

function cancelEditing() {
  updateProfileDisplay(getProfile());
  setEditing(false);
  showMessage("Changes cancelled.");
}

function saveProfile(event) {
  event.preventDefault();

  const nameValue = displayName.value.trim();
  const usernameValue = username.value.trim().replace(/^@/, "");
  const bioValue = bio.value.trim();

  if (nameValue.length < 2) {
    showMessage("Display name must contain at least 2 characters.");
    return;
  }

  if (!/^[a-zA-Z0-9_]{3,20}$/.test(usernameValue)) {
    showMessage("Username must be 3–20 characters and use only letters, numbers or underscores.");
    return;
  }

  if (bioValue.length > 160) {
    showMessage("Your bio must be 160 characters or fewer.");
    return;
  }

  const updatedProfile = {
    displayName: nameValue,
    username: usernameValue,
    bio: bioValue
  };

  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedProfile)
    );

    updateProfileDisplay(updatedProfile);
    setEditing(false);
    showMessage("Profile saved on this device.");
  } catch (error) {
    console.error("Could not save profile:", error);
    showMessage("Could not save your profile. Please try again.");
  }
}

function showProfileImage(file) {
  if (!file || !file.type.startsWith("image/")) {
    showMessage("Please select a valid image.");
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    showMessage("Please choose an image smaller than 5 MB.");
    profileImageInput.value = "";
    return;
  }

  const reader = new FileReader();

  reader.onload = () => {
    const image = document.createElement("img");
    image.src = reader.result;
    image.alt = "Profile picture preview";

    profilePicture.replaceChildren(image);

    showMessage(
      "Picture preview updated. It is not uploaded or synced."
    );
  };

  reader.onerror = () => {
    showMessage("Could not preview this image.");
  };

  reader.readAsDataURL(file);
}

editButton.addEventListener("click", startEditing);

cancelButton.addEventListener("click", cancelEditing);

profileForm.addEventListener("submit", saveProfile);

profileImageInput.addEventListener("change", () => {
  const file = profileImageInput.files[0];

  if (file) {
    showProfileImage(file);
  }
});

// Load saved browser-local profile details
const initialProfile = getProfile();

updateProfileDisplay(initialProfile);

// Keep editing disabled when the page first opens
setEditing(false);

console.log("NEXORA Profile frontend loaded.");
