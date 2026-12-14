
const authForm = document.getElementById("authForm");

const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");

const authTitle = document.getElementById("authTitle");
const authSubtitle = document.getElementById("authSubtitle");

const username = document.getElementById("username");
const password = document.getElementById("password");

const securitySetup = document.getElementById("securitySetup");
const loginOptions = document.getElementById("loginOptions");

const submitButton = document.getElementById("submitButton");
const authMessage = document.getElementById("authMessage");
const forgotPassword = document.getElementById("forgotPassword");
const remember = document.getElementById("remember");

let currentMode = "login";
let submitting = false;

function showMessage(message, type = "info") {
  authMessage.textContent = message;
  authMessage.dataset.type = type;
}

function setMode(mode) {
  currentMode = mode;

  const isSignup = mode === "signup";

  loginTab.classList.toggle("selected", !isSignup);
  signupTab.classList.toggle("selected", isSignup);

  loginTab.setAttribute("aria-pressed", String(!isSignup));
  signupTab.setAttribute("aria-pressed", String(isSignup));

  securitySetup.hidden = !isSignup;
  loginOptions.hidden = isSignup;

  authTitle.textContent = isSignup
    ? "Create Your Account"
    : "Welcome Back";

  authSubtitle.textContent = isSignup
    ? "Create your personal NEXORA identity."
    : "Enter your NEXORA account details.";

  submitButton.textContent = isSignup
    ? "Create NEXORA Account"
    : "Login to NEXORA";

  username.autocomplete = "username";

  password.autocomplete = isSignup
    ? "new-password"
    : "current-password";

  document.querySelectorAll(
    "#securitySetup select, #securitySetup input"
  ).forEach(field => {
    field.required = isSignup;
  });

  authForm.dataset.mode = mode;
  showMessage("");
}

loginTab.addEventListener("click", () => setMode("login"));
signupTab.addEventListener("click", () => setMode("signup"));

function validateCredentials() {
  const usernameValue = username.value.trim();
  const passwordValue = password.value;

  if (usernameValue.length < 3 || usernameValue.length > 24) {
    showMessage("Username must contain 3–24 characters.", "error");
    username.focus();
    return false;
  }

  if (!/^[a-zA-Z0-9_]+$/.test(usernameValue)) {
    showMessage(
      "Use only letters, numbers and underscores in your username.",
      "error"
    );
    username.focus();
    return false;
  }

  if (passwordValue.length < 8 || passwordValue.length > 128) {
    showMessage("Password must contain 8–128 characters.", "error");
    password.focus();
    return false;
  }

  return true;
}

function getSecurityQuestions() {
  const questions = [1, 2, 3].map(number => ({
    question: document.getElementById(`question${number}`).value,
    answer: document.getElementById(`answer${number}`).value.trim()
  }));

  if (questions.some(item => !item.question || item.answer.length < 3)) {
    showMessage(
      "Choose three questions and enter answers of at least 3 characters.",
      "error"
    );
    return null;
  }

  if (new Set(questions.map(item => item.question)).size !== 3) {
    showMessage("Please choose three different questions.", "error");
    return null;
  }

  return questions;
}

function saveSession(data) {
  const storage = remember.checked ? localStorage : sessionStorage;

  localStorage.removeItem("nexora_token");
  sessionStorage.removeItem("nexora_token");
  localStorage.removeItem("nexora_user");
  sessionStorage.removeItem("nexora_user");

  storage.setItem("nexora_token", data.token);
  storage.setItem("nexora_user", JSON.stringify(data.user));
}

async function submitAuth(event) {
  event.preventDefault();

  if (submitting) return;

  showMessage("");

  if (!validateCredentials()) return;

  const isSignup = currentMode === "signup";
  const securityQuestions = isSignup ? getSecurityQuestions() : null;

  if (isSignup && !securityQuestions) return;

  const payload = {
    username: username.value.trim(),
    password: password.value
  };

  if (isSignup) {
    payload.securityQuestions = securityQuestions;
  }

  submitting = true;
  submitButton.disabled = true;
  submitButton.textContent = "Please wait...";

  try {
    const response = await fetch(
      isSignup ? "/api/auth/register" : "/api/auth/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.message || "Authentication failed.");
    }

    saveSession(data);

    showMessage(
      isSignup ? "Account created successfully!" : "Login successful!",
      "success"
    );

    window.location.href = "./index.html";

  } catch (error) {
    showMessage(
      error.message || "Unable to connect. Please try again.",
      "error"
    );
  } finally {
    submitting = false;
    submitButton.disabled = false;

    if (currentMode === "signup") {
      submitButton.textContent = "Create NEXORA Account";
    } else {
      submitButton.textContent = "Login to NEXORA";
    }
  }
}

authForm.addEventListener("submit", submitAuth);

forgotPassword.addEventListener("click", () => {
  window.location.href = "./recovery.html";
});

setMode("login");

console.log("NEXORA authentication connected.");
