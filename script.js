const toast = document.querySelector("#toast");
let toastTimer;

function notify(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1500);
}

document.querySelectorAll(".copy-btn").forEach(button => {
  button.addEventListener("click", async () => {
    const snippet = document.getElementById(button.dataset.code)?.textContent ?? "";
    try {
      await navigator.clipboard.writeText(snippet);
      notify("CSS copied to clipboard");
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = snippet;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand("copy");
      textarea.remove();
      notify(copied ? "CSS copied to clipboard" : "Clipboard access unavailable");
    }
  });
});

document.querySelectorAll(".liquid-btn").forEach(button => {
  button.addEventListener("click", () => {
    button.animate(
      [{ transform: "scale(1)" }, { transform: "scale(.94)" }, { transform: "scale(1)" }],
      { duration: 220, easing: "ease-out" }
    );
  });
});
