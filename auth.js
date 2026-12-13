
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

function showMessage(message) {
  authMessage.textContent = message;
}

function setMode(mode) {
  currentMode = mode;

  const isSignup = mode === "signup";

  loginTab.classList.toggle("selected", !isSignup);
  signupTab.classList.toggle("selected", isSignup);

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

  username.autocomplete = isSignup
    ? "username"
    : "username";

  password.autocomplete = isSignup
    ? "new-password"
    : "current-password";

  document.querySelectorAll(
    "#securitySetup select, #securitySetup input"
  ).forEach(field => {
    field.required = isSignup;
  });

  showMessage("");
}

loginTab.addEventListener("click", () => {
  setMode("login");
});

signupTab.addEventListener("click", () => {
  setMode("signup");
});

authForm.addEventListener("submit", event => {
  event.preventDefault();

  const usernameValue = username.value.trim();
  const passwordValue = password.value;

  if (usernameValue.length < 3) {
    showMessage("Username must contain at least 3 characters.");
    return;
  }

  if (passwordValue.length < 8) {
    showMessage("Password must contain at least 8 characters.");
    return;
  }

  if (currentMode === "signup") {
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

    const selectedQuestions = questions.map(q => q.value);

    if (selectedQuestions.some(q => !q)) {
      showMessage("Please select all three security questions.");
      return;
    }

    if (new Set(selectedQuestions).size !== 3) {
      showMessage("Please choose three different questions.");
      return;
    }

    if (answers.some(a => a.value.trim().length < 3)) {
      showMessage("Each security answer must contain at least 3 characters.");
      return;
    }

    showMessage(
      "Registration interface ready. Backend connection is required to create your account."
    );

  } else {
    showMessage(
      "Login interface ready. Backend connection is required to authenticate your account."
    );
  }
});

forgotPassword.addEventListener("click", () => {
  showMessage(
    "Account recovery will be available after the secure backend is connected."
  );
});

setMode("login");

console.log("NEXORA authentication interface initialized.");
