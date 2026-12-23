"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
function element() {
  const attributes = new Map();
  return {
    textContent: "", handlers: {},
    addEventListener(type, fn) { this.handlers[type] = fn; },
    setAttribute(key, value) { attributes.set(key, value); },
    getAttribute(key) { return attributes.get(key); }
  };
}
const subscribe = element();
subscribe.setAttribute("aria-pressed", "false");
const subscription = element(), status = element(), form = element();
let valid = true, resetCount = 0;
form.checkValidity = () => valid;
form.reset = () => resetCount++;
const elements = {
  "#subscribe-button": subscribe, "#subscribe-status": subscription,
  "#contact-form": form, "#contact-status": status
};
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "main.js"), "utf8"),
  { document: {querySelector: key => elements[key]} });
subscribe.handlers.click();
assert.equal(subscribe.getAttribute("aria-pressed"), "true");
assert.match(subscription.textContent, /activated/);
subscribe.handlers.click();
assert.equal(subscribe.getAttribute("aria-pressed"), "false");
assert.match(subscription.textContent, /deactivated/);
let prevented = false;
form.handlers.submit({preventDefault() { prevented = true; }});
assert.equal(prevented, true);
assert.match(status.textContent, /No data has been sent/);
assert.equal(resetCount, 1);
valid = false;
form.handlers.submit({preventDefault() {}});
assert.equal(resetCount, 1);
console.log("8/8 DOM-model checks passed: subscribe, unsubscribe, submit, reset, invalid form.");
