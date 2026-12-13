
const themeSelect = document.getElementById("themeSelect");

const notificationsToggle = document.getElementById("notificationsToggle");
const messagesToggle = document.getElementById("messagesToggle");
const privateProfileToggle = document.getElementById("privateProfileToggle");

const saveSettingsButton = document.getElementById("saveSettingsButton");
const resetSettingsButton = document.getElementById("resetSettingsButton");
const settingsMessage = document.getElementById("settingsMessage");

const SETTINGS_KEY = "nexora_settings_v1";

const defaultSettings = {
  theme: "dark",
  notifications: false,
  messages: true,
  privateProfile: false
};

function getSettings() {
  try {
    const saved = localStorage.getItem(SETTINGS_KEY);

    if (!saved) return { ...defaultSettings };

    const parsed = JSON.parse(saved);

    return {
      theme: ["dark", "light", "system"].includes(parsed.theme)
        ? parsed.theme
        : defaultSettings.theme,

      notifications:
        typeof parsed.notifications === "boolean"
          ? parsed.notifications
          : defaultSettings.notifications,

      messages:
        typeof parsed.messages === "boolean"
          ? parsed.messages
          : defaultSettings.messages,

      privateProfile:
        typeof parsed.privateProfile === "boolean"
          ? parsed.privateProfile
          : defaultSettings.privateProfile
    };
  } catch (error) {
    console.error("Could not load NEXORA settings:", error);
    return { ...defaultSettings };
  }
}

function applyTheme(theme) {
  // The current NEXORA pages use a dark design.
  // Light and system themes will be fully supported in a later update.
  document.documentElement.dataset.theme = theme;
}

function displaySettings(settings) {
  themeSelect.value = settings.theme;
  notificationsToggle.checked = settings.notifications;
  messagesToggle.checked = settings.messages;
  privateProfileToggle.checked = settings.privateProfile;

  applyTheme(settings.theme);
}

function saveSettings() {
  const settings = {
    theme: themeSelect.value,
    notifications: notificationsToggle.checked,
    messages: messagesToggle.checked,
    privateProfile: privateProfileToggle.checked
  };

  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));

    applyTheme(settings.theme);

    settingsMessage.textContent = "Your preferences have been saved.";
  } catch (error) {
    console.error("Could not save NEXORA settings:", error);
    settingsMessage.textContent =
      "Unable to save preferences on this device.";
  }
}

function resetSettings() {
  const confirmed = confirm(
    "Reset all NEXORA preferences to their default settings?"
  );

  if (!confirmed) return;

  try {
    localStorage.removeItem(SETTINGS_KEY);

    displaySettings(defaultSettings);

    settingsMessage.textContent =
      "Your preferences have been reset.";
  } catch (error) {
    console.error("Could not reset NEXORA settings:", error);
    settingsMessage.textContent =
      "Unable to reset preferences.";
  }
}

saveSettingsButton.addEventListener("click", saveSettings);

resetSettingsButton.addEventListener("click", resetSettings);

// Load saved preferences when the page opens.
displaySettings(getSettings());

console.log("NEXORA Settings loaded.");
