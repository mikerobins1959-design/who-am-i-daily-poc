(function () {
  const key = "whoami-analytics-consent";
  let choice = null;

  try {
    choice = localStorage.getItem(key);
  } catch (e) {}

  function enableAnalytics() {
    if (document.getElementById("umami-tracker")) return;
    const script = document.createElement("script");
    script.id = "umami-tracker";
    script.src = "https://cloud.umami.is/script.js";
    script.dataset.websiteId =
      "da4e750f-4f7e-4410-8a62-6418d63d83d4";
    document.head.appendChild(script);
  }

  function saveChoice(value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      status.textContent = "Unable to save your preference.";
      return;
    }
    location.reload();
  }

  const panel = document.createElement("section");
  panel.id = "analytics-preferences";
  panel.setAttribute("aria-label", "Your privacy choices");
  panel.style.cssText =
    "box-sizing:border-box;width:calc(100% - 32px);max-width:802px;margin:24px auto;padding:20px;" +
    "background:#10202c;color:#e6f7fa;border:1px solid #39717d;" +
    "border-radius:12px;font:16px system-ui;";

  const status = document.createElement("p");
  status.setAttribute("role", "status");

  const heading = document.createElement("h3");
  heading.textContent = "Your privacy choices";

  const description = document.createElement("p");
  description.textContent =
    "We use optional analytics to help improve the game and " +
    "understand which features players enjoy. You can decline " +
    "without affecting your game, scores or streaks.";

  panel.append(heading, description);

  for (const [value, label] of [
    ["accepted", "Allow analytics"],
    ["declined", "Decline analytics"]
  ]) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.style.cssText =
      "padding:12px 18px;margin:6px;background:#10202c;" +
      "color:#e6f7fa;border:1px solid #72dce8;" +
      "border-radius:8px;cursor:pointer;font:inherit;";
    button.addEventListener("click", () => saveChoice(value));
    panel.appendChild(button);
  }

  status.textContent = choice === "accepted"
    ? "Analytics allowed."
    : choice === "declined"
    ? "Analytics declined."
    : "Analytics is off until you allow it.";

  panel.appendChild(status);

  if (choice === "accepted" || choice === "declined") {
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    summary.textContent = choice === "accepted"
      ? "Analytics: On · Change preferences"
      : "Analytics: Off · Change preferences";
    status.remove();
    heading.style.marginTop = "18px";
    summary.style.cssText =
      "cursor:pointer;color:#72dce8;font-size:14px;";
    details.appendChild(summary);

    while (panel.firstChild) {
      details.appendChild(panel.firstChild);
    }

    panel.appendChild(details);
    panel.style.padding = "12px 16px";
    panel.style.margin = "16px auto";
  }
  const footer = document.querySelector("footer");
  if (footer) {
    footer.before(panel);
  } else {
    document.body.appendChild(panel);
  }

  window.addEventListener("storage", function (event) {
    if (event.key === key || event.key === null) {
      location.reload();
    }
  });

  if (choice === "accepted") enableAnalytics();
})();
