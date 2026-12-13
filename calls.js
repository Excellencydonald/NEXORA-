
const voiceCallButton = document.getElementById("voiceCallButton");
const videoCallButton = document.getElementById("videoCallButton");

const callList = document.getElementById("callList");
const clearHistoryButton = document.getElementById("clearHistoryButton");
const emptyHistory = document.getElementById("emptyHistory");

function showCallPreview(type, contact = "NEXORA User") {
  const callType = type === "video" ? "video" : "voice";

  alert(
    `${callType === "video" ? "Video" : "Voice"} call preview\n\n` +
    `Contact: ${contact}\n\n` +
    "This is a frontend demonstration. Real calls are not connected yet."
  );
}

// Start a demo voice call
voiceCallButton.addEventListener("click", () => {
  showCallPreview("voice");
});

// Start a demo video call
videoCallButton.addEventListener("click", () => {
  showCallPreview("video");
});

// Call again from recent calls
callList.addEventListener("click", (event) => {
  const callButton = event.target.closest(".call-again");

  if (!callButton) return;

  const contact = callButton.dataset.contact || "NEXORA User";

  showCallPreview("voice", contact);
});

// Clear demonstration call history
clearHistoryButton.addEventListener("click", () => {
  if (!callList.children.length) {
    return;
  }

  const confirmed = confirm(
    "Are you sure you want to clear this demonstration call history?"
  );

  if (!confirmed) return;

  callList.replaceChildren();

  emptyHistory.hidden = false;
});

// Show the correct initial history state
function updateHistoryDisplay() {
  const hasCalls = callList.children.length > 0;

  emptyHistory.hidden = hasCalls;
}

updateHistoryDisplay();

console.log("NEXORA Calls frontend loaded.");
