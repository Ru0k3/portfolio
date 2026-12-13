// Copy-email button. Falls back to showing the address if clipboard access fails.
const button = document.getElementById("copy-email");
const status = document.getElementById("copy-status");

button.addEventListener("click", async () => {
  const email = button.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    status.textContent = "Copied: " + email;
  } catch {
    status.textContent = "Copy failed. The address is " + email;
  }
});
