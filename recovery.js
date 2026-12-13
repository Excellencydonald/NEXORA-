
const recoveryForm = document.getElementById("recoveryForm");
const recoveryMessage = document.getElementById("recoveryMessage");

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

recoveryForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const username = document.getElementById("username").value.trim();
  const newPassword = document.getElementById("newPassword").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  if (username.length < 3) {
    recoveryMessage.textContent =
      "Username must contain at least 3 characters.";
    return;
  }

  const selectedQuestions = questionFields.map(field => field.value);

  if (selectedQuestions.some(question => !question)) {
    recoveryMessage.textContent =
      "Please select all three security questions.";
    return;
  }

  if (new Set(selectedQuestions).size !== 3) {
    recoveryMessage.textContent =
      "Please select three different security questions.";
    return;
  }

  if (answerFields.some(field => field.value.trim().length < 3)) {
    recoveryMessage.textContent =
      "Each security answer must contain at least 3 characters.";
    return;
  }

  if (newPassword.length < 8) {
    recoveryMessage.textContent =
      "Your new password must contain at least 8 characters.";
    return;
  }

  if (newPassword !== confirmPassword) {
    recoveryMessage.textContent =
      "Your passwords do not match.";
    return;
  }

  recoveryMessage.textContent =
    "Recovery interface ready. Secure backend verification is required before your password can be changed.";
});

console.log("NEXORA recovery interface initialized.");
