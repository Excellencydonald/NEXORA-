
const aiForm = document.getElementById("aiForm");
const aiInput = document.getElementById("aiInput");
const sendButton = document.getElementById("sendButton");

const chatMessages = document.getElementById("chatMessages");
const welcomeSection = document.getElementById("welcomeSection");

const newChatButton = document.getElementById("newChatButton");
const chatHistory = document.getElementById("chatHistory");

const suggestions = document.querySelectorAll(".suggestion");

let conversations = [];
let activeConversationId = null;

function createConversation() {
  const conversation = {
    id: Date.now().toString(),
    title: "New conversation",
    messages: []
  };

  conversations.unshift(conversation);
  activeConversationId = conversation.id;

  renderHistory();
  renderMessages();

  return conversation;
}

function getActiveConversation() {
  return conversations.find(
    conversation => conversation.id === activeConversationId
  );
}

function renderHistory() {
  chatHistory.replaceChildren();

  if (conversations.length === 0) {
    const empty = document.createElement("p");
    empty.className = "history-empty";
    empty.textContent = "Your conversations will appear here.";
    chatHistory.appendChild(empty);
    return;
  }

  conversations.forEach(conversation => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "history-empty";
    button.style.textAlign = "left";
    button.style.width = "100%";
    button.style.border = "0";
    button.style.borderRadius = "9px";
    button.style.background =
      conversation.id === activeConversationId
        ? "rgba(53, 216, 245, 0.12)"
        : "transparent";
    button.style.color = "#dce7ff";
    button.style.cursor = "pointer";
    button.textContent = conversation.title;

    button.addEventListener("click", () => {
      activeConversationId = conversation.id;
      renderHistory();
      renderMessages();
    });

    chatHistory.appendChild(button);
  });
}

function addMessage(role, content) {
  const conversation = getActiveConversation();

  if (!conversation) return;

  conversation.messages.push({ role, content });

  if (conversation.messages.length === 1 && role === "user") {
    conversation.title =
      content.length > 28
        ? content.slice(0, 28) + "..."
        : content;
  }

  renderHistory();
  renderMessages();
}

function renderMessages() {
  const conversation = getActiveConversation();

  chatMessages.replaceChildren();

  const hasMessages =
    conversation && conversation.messages.length > 0;

  welcomeSection.hidden = Boolean(hasMessages);
  chatMessages.hidden = !hasMessages;

  if (!hasMessages) return;

  conversation.messages.forEach(message => {
    const wrapper = document.createElement("div");
    wrapper.className = `chat-message ${message.role}`;

    if (message.role === "assistant") {
      const avatar = document.createElement("div");
      avatar.className = "message-avatar";
      avatar.textContent = "N";
      wrapper.appendChild(avatar);
    }

    const content = document.createElement("div");
    content.className = "message-content";
    content.textContent = message.content;

    wrapper.appendChild(content);
    chatMessages.appendChild(wrapper);
  });

  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function sendMessage(message) {
  const cleanedMessage = message.trim();

  if (!cleanedMessage) return;

  if (!getActiveConversation()) {
    createConversation();
  }

  addMessage("user", cleanedMessage);

  addMessage(
    "assistant",
    "NEXORA AI is not connected to its AI backend yet. Your message has been added to this local demonstration. The next development step is connecting a secure AI service."
  );

  aiInput.value = "";
  aiInput.focus();
}

aiForm.addEventListener("submit", event => {
  event.preventDefault();

  sendMessage(aiInput.value);
});

newChatButton.addEventListener("click", () => {
  createConversation();
  aiInput.focus();
});

suggestions.forEach(button => {
  button.addEventListener("click", () => {
    const prompt = button.dataset.prompt;

    if (prompt) {
      sendMessage(prompt);
    }
  });
});

// Start with an empty chat
renderHistory();
renderMessages();

console.log("NEXORA AI frontend loaded.");
