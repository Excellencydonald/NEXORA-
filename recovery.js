
const recoveryForm = document.getElementById("recoveryForm");
const recoveryMessage = document.getElementById("recoveryMessage");

const usernameField = document.getElementById("username");
const newPasswordField = document.getElementById("newPassword");
const confirmPasswordField = document.getElementById("confirmPassword");

const questionFields = [
  document.getElementById("question1"),
  document.getElementById("question2"),
  document.getElementById("question3")
];

const answerFields = [
  document.getElementById("answer1"),
  document.getElementById("answer2"),
  document.getElementById("answer3")
];

function showMessage(message, type = "info") {
  recoveryMessage.textContent = message;
  recoveryMessage.dataset.type = type;
}

function validateRecoveryForm() {
  const username = usernameField.value.trim();
  const newPassword = newPasswordField.value;
  const confirmPassword = confirmPasswordField.value;

  if (username.length < 3 || username.length > 24) {
    showMessage(
      "Username must contain between 3 and 24 characters.",
      "error"
    );
    usernameField.focus();
    return false;
  }

  if (!/^[a-zA-Z0-9_]+$/.test(username)) {
    showMessage(
      "Use only letters, numbers and underscores in your username.",
      "error"
    );
    usernameField.focus();
    return false;
  }

  const selectedQuestions = questionFields.map(field => field.value);

  if (selectedQuestions.some(question => !question)) {
    showMessage("Please select all three security questions.", "error");
    return false;
  }

  if (new Set(selectedQuestions).size !== 3) {
    showMessage(
      "Please select three different security questions.",
      "error"
    );
    return false;
  }

  if (answerFields.some(field => field.value.trim().length < 3)) {
    showMessage(
      "Each security answer must contain at least 3 characters.",
      "error"
    );
    return false;
  }

  if (newPassword.length < 8) {
    showMessage(
      "Your new password must contain at least 8 characters.",
      "error"
    );
    newPasswordField.focus();
    return false;
  }

  if (newPassword.length > 128) {
    showMessage("Your new password is too long.", "error");
    newPasswordField.focus();
    return false;
  }

  if (newPassword !== confirmPassword) {
    showMessage("Your passwords do not match.", "error");
    confirmPasswordField.focus();
    return false;
  }

  return true;
}

if (
  recoveryForm &&
  recoveryMessage &&
  usernameField &&
  newPasswordField &&
  confirmPasswordField &&
  questionFields.every(Boolean) &&
  answerFields.every(Boolean)
) {
  recoveryForm.addEventListener("submit", event => {
    event.preventDefault();

    showMessage("");

    if (!validateRecoveryForm()) return;

    showMessage(
      "Your details passed validation. A secure backend must verify your account before changing your password.",
      "success"
    );
  });
} else {
  console.error("NEXORA recovery form is missing required elements.");
}

console.log("NEXORA recovery validation initialized.");
