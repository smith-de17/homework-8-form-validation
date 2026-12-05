# Homework 8: Form with Validation &amp; API Fetch

Study group sign-up form by Destinie Smith, for Web Development (B).

Live site: https://smith-de17.github.io/homework-8-form-validation/

## What it does

- **Accessible HTML form** — 5 fields, each with a `<label for="id">` linked to its input, with appropriate input types:
  - Full name (`text`)
  - Email address (`email`)
  - Course (`select`)
  - Preferred meeting day (`select`)
  - What do you want help with? (`textarea`)
- **Empty field validation** — JavaScript intercepts submit with `event.preventDefault()`, checks for empty required fields, and shows a visible error message in the DOM (not `alert()`). The first invalid field gets focus.
- **Format validation &amp; auto-clear** — the email field must match a valid email format (must contain `@` and a dot after it). Each error clears automatically when the user begins correcting that field, and `aria-invalid` is set / removed so screen readers hear the change.
- **Bonus: API fetch** — the "Get a cat fact" button uses `fetch()` to call the free public API at `https://catfact.ninja/fact`, displays the fact in the DOM, and handles errors with `response.ok` and `.catch()`.

## Files

- `index.html` — form and page structure
- `styles.css` — styling, responsive layout, visible focus styles
- `script.js` — validation and API fetch

## How to test it

1. Click "Sign me up" with the form empty — you should see an error under each field.
2. Type a bad email like `notanemail` — you should see "Please enter a valid email address…"
3. Start typing in a field with an error — the error should clear.
4. Fill in every field correctly and submit — you should see "Thanks! You're signed up…"
5. Click "Get a cat fact" — a cat fact should appear, or a friendly error if the API is down.
