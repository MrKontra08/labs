"use strict";

const subscribe = document.querySelector("#subscribe-button");
const subscribeStatus = document.querySelector("#subscribe-status");
subscribe.addEventListener("click", () => {
  const enabled = subscribe.getAttribute("aria-pressed") !== "true";
  subscribe.setAttribute("aria-pressed", String(enabled));
  subscribe.textContent = enabled ? "Unsubscribe (demo)" : "Subscribe to Puzzle of the Day";
  subscribeStatus.textContent = enabled
    ? "Subscription demo activated. No email will be sent."
    : "Subscription demo deactivated.";
});

const form = document.querySelector("#contact-form");
form.addEventListener("submit", event => {
  event.preventDefault();
  if (!form.checkValidity()) return;
  document.querySelector("#contact-status").textContent =
    "Demo submission accepted. No data has been sent.";
  form.reset();
});
