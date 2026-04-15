// ===== Validace registračního formuláře =====
const firstNameInput = document.getElementById("first-name");
const lastNameInput = document.getElementById("last-name");
const loginEmailInput = document.getElementById("login-email");
const registerForm = document.getElementById("register-form");
const registerMessage = document.getElementById("register-message");
const passwordInput = document.getElementById("password");
const passwordAgainInput = document.getElementById("password-again");
const passwordHint = document.getElementById("password-hint");

// Vyčistí barevné zvýraznění polí s heslem
function clearPasswordState() {
  passwordInput.classList.remove("input-valid", "input-invalid");
  passwordAgainInput.classList.remove("input-valid", "input-invalid");
}

// Zkontroluje, zda jsou obě hesla vyplněná a stejná
function validatePasswordFields() {
  const password = passwordInput.value;
  const passwordAgain = passwordAgainInput.value;
  const passwordsMatch = password !== "" && password === passwordAgain;

  clearPasswordState();
  passwordHint.classList.remove("error", "success");

  if (!password && !passwordAgain) {
    passwordHint.textContent = "Zadej stejné heslo do obou polí.";
    return false;
  }

  if (!passwordAgain) {
    passwordHint.textContent = "Potvrď ještě heslo do druhého pole.";
    return false;
  }

  if (!passwordsMatch) {
    passwordInput.classList.add("input-invalid");
    passwordAgainInput.classList.add("input-invalid");
    passwordHint.textContent = "Hesla se neshodují.";
    passwordHint.classList.add("error");
    return false;
  }

  passwordInput.classList.add("input-valid");
  passwordAgainInput.classList.add("input-valid");
  passwordHint.textContent = "Hesla se shodují.";
  passwordHint.classList.add("success");
  return true;
}

passwordInput.addEventListener("input", validatePasswordFields);
passwordAgainInput.addEventListener("input", validatePasswordFields);

registerForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const firstName = firstNameInput.value.trim();
  const lastName = lastNameInput.value.trim();
  const email = loginEmailInput.value.trim();
  const password = passwordInput.value.trim();
  const passwordAgain = passwordAgainInput.value.trim();

  const setRegisterMessageState = (text, success) => {
    registerMessage.textContent = text;
    registerMessage.classList.remove("error", "success");
    registerMessage.classList.add(success ? "success" : "error");
  };

  if (!firstName || !lastName || !email || !password || !passwordAgain) {
    setRegisterMessageState("Vyplň prosím všechna pole.", false);
    return;
  }

  if (!isValidEmail(email)) {
    setRegisterMessageState("Zadej platný e-mail.", false);
    return;
  }

  if (!validatePasswordFields()) {
    setRegisterMessageState("Hesla se musí shodovat.", false);
    return;
  }

  setRegisterMessageState(
    `Registrace proběhla úspěšně. Vítej, ${firstName}!`,
    true,
  );
  registerForm.reset();
  passwordHint.textContent = "Zadej stejné heslo do obou polí.";
  passwordHint.classList.remove("error", "success");
  clearPasswordState();
});
