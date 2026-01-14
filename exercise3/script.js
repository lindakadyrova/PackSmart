function checkStrength(password) {
  let strength = 0;

  if (password.length >= 8) strength += 1;
  if (password.match(/[A-Z]/)) strength += 1;
  if (password.match(/[0-9]/)) strength += 1;
  if (password.match(/[^A-Za-z0-9]/)) strength += 1;

  return strength;
}


const passwordInput = document.getElementById("password");
const resultDiv = document.getElementById("result");

passwordInput.addEventListener("input", function () {
  const strength = checkStrength(this.value);
  let text = "";
  let color = "";

  switch (strength) {
    case 0:
    case 1:
      text = "Weak";
      color = "red";
      break;
    case 2:
    case 3:
      text = "Moderate";
      color = "orange";
      break;
    case 4:
      text = "Strong";
      color = "green";
      break;
  }

  resultDiv.innerHTML = text;
  resultDiv.style.color = color;

  localStorage.setItem("savedPassword", this.value);
});

// Der folgende Teil ist sicherheitstechnisch NICHT geeignet. Wurde nurz zu übungszwecken verwendet
window.addEventListener("load", () => {
  const stored = localStorage.getItem("savedPassword");
  if (stored) {
    passwordInput.value = stored;
    passwordInput.dispatchEvent(new Event("input"));
  }
});
