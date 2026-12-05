// Homework 8: Form with Validation & API Fetch
// Destinie Smith — Study Group Sign-Up

const form = document.getElementById("signup-form");
const formStatus = document.getElementById("form-status");

// Each field: its input, its error span, and its messages.
const fields = [
  {
    input: document.getElementById("name"),
    error: document.getElementById("name-error"),
    emptyMessage: "Please enter your full name.",
  },
  {
    input: document.getElementById("email"),
    error: document.getElementById("email-error"),
    emptyMessage: "Please enter your email address.",
    formatMessage: "Please enter a valid email address, like name@example.com.",
  },
  {
    input: document.getElementById("course"),
    error: document.getElementById("course-error"),
    emptyMessage: "Please choose a course.",
  },
  {
    input: document.getElementById("meeting-day"),
    error: document.getElementById("meeting-day-error"),
    emptyMessage: "Please choose a meeting day.",
  },
  {
    input: document.getElementById("message"),
    error: document.getElementById("message-error"),
    emptyMessage: "Please say what you want help with.",
  },
];

function showError(field, message) {
  field.error.textContent = message;
  field.input.setAttribute("aria-invalid", "true");
}

function clearError(field) {
  field.error.textContent = "";
  field.input.removeAttribute("aria-invalid");
}

function validateField(field) {
  const value = field.input.value.trim();

  // 1. Empty field check
  if (value === "") {
    showError(field, field.emptyMessage);
    return false;
  }

  // 2. Format check — email only: must contain @ and a dot after it
  if (field.input.id === "email") {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(value)) {
      showError(field, field.formatMessage);
      return false;
    }
  }

  clearError(field);
  return true;
}

// 3. Error clears automatically when the user begins correcting the field
fields.forEach((field) => {
  const eventName = field.input.tagName === "SELECT" ? "change" : "input";
  field.input.addEventListener(eventName, () => {
    if (field.input.value.trim() !== "") {
      validateField(field);
    } else {
      clearError(field);
    }
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  let firstInvalid = null;
  let allValid = true;

  fields.forEach((field) => {
    const valid = validateField(field);
    if (!valid) {
      allValid = false;
      if (!firstInvalid) firstInvalid = field.input;
    }
  });

  if (!allValid) {
    formStatus.textContent = "Please fix the errors above and try again.";
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  formStatus.textContent = "Thanks! You're signed up — I'll email you to confirm a time.";
  form.reset();
});

// Bonus: fetch() a free public API and display the result in the DOM
const catFactButton = document.getElementById("cat-fact-button");
const apiResult = document.getElementById("api-result");

catFactButton.addEventListener("click", () => {
  catFactButton.disabled = true;
  apiResult.textContent = "Loading a cat fact…";

  fetch("https://catfact.ninja/fact?max_length=140")
    .then((response) => {
      if (!response.ok) {
        throw new Error("The cat fact service did not respond.");
      }
      return response.json();
    })
    .then((data) => {
      apiResult.textContent = data.fact;
    })
    .catch(() => {
      apiResult.textContent =
        "Sorry, I couldn't load a cat fact. Please try again.";
    })
    .finally(() => {
      catFactButton.disabled = false;
    });
});
