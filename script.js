const valueInput = document.getElementById("convert-value");
const fromInput = document.getElementById("convert-from");
const toInput = document.getElementById("convert-to");
const convertResult = document.getElementById("convert-result");

const passwordLength = document.getElementById("password-length");
const passwordButton = document.getElementById("generate-password");
const passwordResult = document.getElementById("password-result");

const textInput = document.getElementById("text-input");
const wordCount = document.getElementById("word-count");
const charCount = document.getElementById("char-count");
const readingTime = document.getElementById("reading-time");

function convertUnit() {
  const value = Number(valueInput.value);
  const from = fromInput.value;
  const to = toInput.value;

  if (!Number.isFinite(value)) {
    convertResult.textContent = "Enter a valid number";
    return;
  }

  const factors = {
    km: { mi: 0.621371 },
    mi: { km: 1.60934 },
    kg: { lb: 2.20462 },
    lb: { kg: 0.453592 }
  };

  if (from === to) {
    convertResult.textContent = `${value.toFixed(2)} ${to}`;
    return;
  }

  if (!factors[from] || !factors[from][to]) {
    convertResult.textContent = "Unsupported conversion pair";
    return;
  }

  const converted = value * factors[from][to];
  convertResult.textContent = `${value} ${from} = ${converted.toFixed(2)} ${to}`;
}

function generatePassword() {
  const length = Math.max(6, Math.min(64, Number(passwordLength.value) || 16));
  const charset = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*()";

  const buffer = new Uint32Array(length);
  crypto.getRandomValues(buffer);

  const password = Array.from(buffer, (n) => charset[n % charset.length]).join("");
  passwordResult.textContent = password;
}

function analyzeText() {
  const text = textInput.value;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const chars = text.length;
  const minutes = Math.max(1, Math.ceil(words / 200));

  wordCount.textContent = String(words);
  charCount.textContent = String(chars);
  readingTime.textContent = words === 0 ? "0 min" : `${minutes} min`;
}

[valueInput, fromInput, toInput].forEach((el) => el.addEventListener("input", convertUnit));
passwordButton.addEventListener("click", generatePassword);
textInput.addEventListener("input", analyzeText);

convertUnit();
generatePassword();
analyzeText();
