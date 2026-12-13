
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

let currentMode = "login";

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

loginTab.addEventListener("click", () => {
  setMode("login");
});

signupTab.addEventListener("click", () => {
  setMode("signup");
});

function validateCredentials() {
  const usernameValue = username.value.trim();
  const passwordValue = password.value;

  if (usernameValue.length < 3) {
    showMessage("Username must contain at least 3 characters.", "error");
    username.focus();
    return false;
  }

  if (usernameValue.length > 24) {
    showMessage("Username cannot exceed 24 characters.", "error");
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

  if (passwordValue.length < 8) {
    showMessage("Password must contain at least 8 characters.", "error");
    password.focus();
    return false;
  }

  if (passwordValue.length > 128) {
    showMessage("Password is too long.", "error");
    password.focus();
    return false;
  }

  return true;
}

function validateSecurityQuestions() {
  const questions = [
    document.getElementById("question1"),
    document.getElementById("question2"),
    document.getElementById("question3")
  ];

  const answers = [
    document.getElementById("answer1"),
    document.getElementById("answer2"),
    document.getElementById("answer3")
  ];

  if (questions.some(field => !field) ||
      answers.some(field => !field)) {
    showMessage("Security question fields are missing.", "error");
    return false;
  }

  const selectedQuestions = questions.map(field => field.value);

  if (selectedQuestions.some(value => !value)) {
    showMessage("Please select all three security questions.", "error");
    return false;
  }

  if (new Set(selectedQuestions).size !== 3) {
    showMessage("Please choose three different questions.", "error");
    return false;
  }

  if (answers.some(field => field.value.trim().length < 3)) {
    showMessage(
      "Each security answer must contain at least 3 characters.",
      "error"
    );
    return false;
  }

  return true;
}

authForm.addEventListener("submit", event => {
  event.preventDefault();

  showMessage("");

  if (!validateCredentials()) return;

  if (currentMode === "signup" && !validateSecurityQuestions()) {
    return;
  }

  if (currentMode === "signup") {
    showMessage(
      "Your details passed validation. Account creation will be available after backend connection.",
      "success"
    );
  } else {
    showMessage(
      "Your details passed validation. Login will be available after backend connection.",
      "success"
    );
  }
});

forgotPassword.addEventListener("click", () => {
  window.location.href = "./recovery.html";
});

setMode("login");

console.log("NEXORA authentication validation initialized.");
