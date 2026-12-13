// Reveal cards on scroll, and copy-email with a fallback message.
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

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
