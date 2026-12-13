
const chatList = document.getElementById("chatList");
const searchChats = document.getElementById("searchChats");
const messageArea = document.getElementById("messageArea");
const messageForm = document.getElementById("messageForm");
const messageInput = document.getElementById("messageInput");

const activeChatName = document.getElementById("activeChatName");
const activeAvatar = document.getElementById("activeAvatar");
const newChatButton = document.getElementById("newChatButton");

let currentChat = "NEXORA Team";

const conversations = {
  "NEXORA Team": [],
  "Personal Notes": []
};

function createMessageBubble(message) {
  const bubble = document.createElement("div");
  bubble.className = "message-bubble sent";
  bubble.textContent = message;
  messageArea.appendChild(bubble);
}

function showConversation(name) {
  currentChat = name;

  activeChatName.textContent = name;
  activeAvatar.textContent = name.charAt(0).toUpperCase();

  messageArea.innerHTML = "";

  if (conversations[name].length === 0) {
    const welcome = document.createElement("div");
    welcome.className = "welcome-message";

    const logo = document.createElement("div");
    logo.className = "large-logo";
    logo.textContent = name.charAt(0).toUpperCase();

    const title = document.createElement("h2");
    title.textContent = name;

    const description = document.createElement("p");
    description.textContent = "Your conversation starts here.";

    welcome.append(logo, title, description);
    messageArea.appendChild(welcome);
  } else {
    conversations[name].forEach(message => {
      createMessageBubble(message);
    });
  }

  document.querySelectorAll(".chat-item").forEach(item => {
    item.classList.toggle(
      "active",
      item.dataset.name === name
    );
  });
}

function addConversation(name) {
  const item = document.createElement("button");
  item.type = "button";
  item.className = "chat-item";
  item.dataset.name = name;

  const avatar = document.createElement("div");
  avatar.className = "avatar purple";
  avatar.textContent = name.charAt(0).toUpperCase();

  const details = document.createElement("div");
  details.className = "chat-details";

  const title = document.createElement("strong");
  title.textContent = name;

  const preview = document.createElement("span");
  preview.textContent = "New conversation";

  details.append(title, preview);

  const time = document.createElement("small");
  time.textContent = "Now";

  item.append(avatar, details, time);

  item.addEventListener("click", () => {
    showConversation(name);
  });

  chatList.prepend(item);
}

document.querySelectorAll(".chat-item").forEach(item => {
  item.addEventListener("click", () => {
    showConversation(item.dataset.name);
  });
});

searchChats.addEventListener("input", () => {
  const searchValue = searchChats.value.toLowerCase().trim();

  document.querySelectorAll(".chat-item").forEach(item => {
    const name = item.dataset.name.toLowerCase();

    item.style.display = name.includes(searchValue)
      ? "flex"
      : "none";
  });
});

messageForm.addEventListener("submit", event => {
  event.preventDefault();

  const message = messageInput.value.trim();

  if (!message) return;

  conversations[currentChat].push(message);

  messageArea.innerHTML = "";
  conversations[currentChat].forEach(createMessageBubble);

  const currentItem = document.querySelector(
    `.chat-item[data-name="${CSS.escape(currentChat)}"]`
  );

  if (currentItem) {
    const preview = currentItem.querySelector(".chat-details span");
    preview.textContent = message;
  }

  messageInput.value = "";
  messageArea.scrollTop = messageArea.scrollHeight;
});

newChatButton.addEventListener("click", () => {
  const name = prompt("Enter a conversation name:");

  if (!name || !name.trim()) return;

  const chatName = name.trim();

  if (conversations[chatName]) {
    showConversation(chatName);
    return;
  }

  conversations[chatName] = [];

  addConversation(chatName);
  showConversation(chatName);
});

showConversation(currentChat);

console.log("NEXORA messaging interface initialized.");
